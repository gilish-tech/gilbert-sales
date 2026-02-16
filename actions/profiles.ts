'use server'

import { fetchFromAPI } from "@/lib/api";
import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { revalidatePath } from "next/cache";

const COOKIE_NAME = 'auth_token';

async function getToken() {
    const cookieStore = await cookies();
    return cookieStore.get(COOKIE_NAME)?.value;
}

export async function getProfiles(skip = 0, limit = 20) {
    const token = await getToken();
    if (!token) return { error: "Unauthorized" };

    // If no token, maybe we shouldn't even fetch, but let api handle it
    // But for SSR, we might want to redirect. 
    // For now simple fetch.

    try {
        const data = await fetchFromAPI(`/profiles/?skip=${skip}&limit=${limit}`, {
            headers: { Authorization: `Bearer ${token}` },
        });
        return data;
    } catch (error: any) {
        console.error("Failed to fetch profiles", error);
        return []; // Return empty or handle error
    }
}

export async function ingestProfile(formData: FormData) {
    const token = await getToken();
    if (!token) redirect('/login');

    const linkedin_url = formData.get('linkedin_url');
    const company_url = formData.get('company_url');

    if (!linkedin_url && !company_url) {
        return { error: 'Provide at least one URL' };
    }

    const payload: any = {};
    if (linkedin_url) payload.linkedin_url = linkedin_url;
    if (company_url) payload.company_url = company_url;

    try {
        await fetchFromAPI('/profiles/ingest', {
            method: 'POST',
            headers: { Authorization: `Bearer ${token}` },
            body: JSON.stringify(payload),
        });

        revalidatePath('/'); // Refresh dashboard list
        return { success: true };
    } catch (error: any) {
        return { error: error.message || 'Ingestion failed' };
    }
}

export async function getProfile(id: string) {
    const token = await getToken();
    if (!token) return { error: "Unauthorized" };

    try {
        const data = await fetchFromAPI(`/profiles/${id}`, {
            headers: { Authorization: `Bearer ${token}` },
        });
        return data;
    } catch (error: any) {
        console.error(`Failed to fetch profile ${id}`, error);
        return null;
    }
}

export async function getCompleteProfile(id: string) {
    const token = await getToken();

    if (!token) {
        return { error: "Unauthorized" };
    }

    try {
        const data = await fetchFromAPI(`/profiles/${id}/complete`, {
            headers: { Authorization: `Bearer ${token}` },
        });
        return data;
    } catch (error: any) {
        console.error(`Failed to fetch complete profile ${id}`, error);
        return { error: error.message || "Unknown error occurred" };
    }
}

export async function exportProfilePdf(profileId: string) {
    const token = await getToken();
    if (!token) {
        return { error: "Unauthorized - Please login to export profiles" };
    }

    try {
        const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';
        const response = await fetch(`${API_URL}/export/pdf/${profileId}`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            const error = await response.json().catch(() => ({ detail: 'Export failed' }));
            throw new Error(error.detail || 'Export failed');
        }

        // Get the blob data
        const blob = await response.blob();

        // Convert blob to base64 for client-side download
        const arrayBuffer = await blob.arrayBuffer();
        const base64 = Buffer.from(arrayBuffer).toString('base64');

        return {
            success: true,
            data: base64,
            contentType: 'application/pdf'
        };
    } catch (error: any) {
        console.error('PDF export failed:', error);
        return { error: error.message || 'PDF export failed' };
    }
}

export async function exportProfileJson(profileId: string) {
    const token = await getToken();
    if (!token) {
        return { error: "Unauthorized - Please login to export profiles" };
    }

    try {
        const API_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:8000/api';
        const response = await fetch(`${API_URL}/export/json/${profileId}`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json',
            },
        });

        if (!response.ok) {
            const error = await response.json().catch(() => ({ detail: 'Export failed' }));
            throw new Error(error.detail || 'Export failed');
        }

        const data = await response.json();

        return {
            success: true,
            data: data
        };
    } catch (error: any) {
        console.error('JSON export failed:', error);
        return { error: error.message || 'JSON export failed' };
    }
}


export async function deleteProfile(profileId: string) {
    const token = await getToken();
    if (!token) {
        return { error: "Unauthorized" };
    }

    try {
        await fetchFromAPI(`/profiles/${profileId}`, {
            method: 'DELETE',
            headers: { Authorization: `Bearer ${token}` },
        });

        revalidatePath('/');
        return { success: true };
    } catch (error: any) {
        return { error: error.message || 'Deletion failed' };
    }
}
