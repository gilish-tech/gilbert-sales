// Complete Profile Types matching backend /complete endpoint

export type ProfileStatus = "pending" | "processing" | "completed" | "failed";
export type ProfileType = "personality" | "company_sales";

// ============= Personality Profile Types =============

// DISC Types
export type DISCType = "D" | "I" | "S" | "C" | "mixed";

export interface DISCProfile {
    primary: DISCType;
    secondary?: DISCType;
    confidence: number;
    implications_for_pitch: string[];
}

// HBDI Types
export type HBDIQuadrant = "analytical_blue" | "practical_green" | "relational_red" | "experimental_yellow";
export type OCEANLevel = "low" | "medium" | "high";

export interface HBDIProfile {
    analytical_blue: OCEANLevel;
    practical_green: OCEANLevel;
    relational_red: OCEANLevel;
    experimental_yellow: OCEANLevel;
    dominant_quadrants: HBDIQuadrant[];
    implications_for_pitch: string[];
}

// OCEAN Types
export interface OCEANProfile {
    openness: OCEANLevel;
    conscientiousness: OCEANLevel;
    extraversion: OCEANLevel;
    agreeableness: OCEANLevel;
    neuroticism: OCEANLevel;
    implications_for_pitch: string[];
}

// Decision Lens Types
export type DecisionLensType = "roi" | "innovation" | "trust" | "simplicity" | "speed" | "compliance";

export interface DecisionLensProfile {
    primary: DecisionLensType;
    secondary: DecisionLensType[];
    how_to_frame_value: string[];
}

// Motivators Types
export type RiskProfile = "risk_averse" | "balanced" | "risk_seeking";

export interface Motivators {
    career_motivators: string[];
    company_motivators: string[];
    risk_profile: RiskProfile;
    what_this_person_cares_about_most: string[];
}

// Communication Style Types
export type ToneType = "direct" | "concise" | "visionary" | "data_driven" | "relationship_oriented" | "informal" | "formal" | "technical" | "consultative";
export type MessageLength = "very_short" | "short" | "medium" | "long_form";
export type ContentType = "bullets" | "short_story" | "case_study" | "metrics_snapshot" | "visuals_deck" | "technical_docs" | "demo" | "video";

export interface CommunicationStyle {
    tone_to_use: ToneType[];
    message_length_preference: MessageLength;
    preferred_content_type: ContentType[];
    mirroring_guidance: string[];
}

// Psychology Profile (combines all personality assessments)
export interface PsychologyProfile {
    disc: DISCProfile;
    hbdi: HBDIProfile;
    ocean: OCEANProfile;
    decision_lens: DecisionLensProfile;
    motivators: Motivators;
    communication_style: CommunicationStyle;
}

// Pitch Recommendation Types
export interface PitchAngle {
    label: string;
    core_claim: string;
    why_it_resonates_with_this_prospect: string[];
}

export interface SupportingAngle {
    label: string;
    core_claim: string;
    use_when: string;
}

export interface PitchRecommendation {
    headline: string;
    primary_pitch_angle: PitchAngle;
    supporting_angles: SupportingAngle[];
}

// ============= Company Sales Intelligence Types =============

export type CompanyStage = "startup" | "growth" | "enterprise" | "public";
export type BuyingSignal = "hiring" | "funding" | "expansion" | "problem_indicators" | "competitor_adoption" | "regulatory_pressure";
export type DecisionMakingStyle = "top_down" | "consensus" | "bottom_up" | "decentralized";

export interface CompanyPainPoint {
    pain_point: string;
    evidence: string[];
    severity: "HIGH" | "MEDIUM" | "LOW";
}

export interface BuyingSignalAnalysis {
    active_signals: BuyingSignal[];
    signal_details: string[];
    buying_urgency: "HIGH" | "MEDIUM" | "LOW";
    budget_likelihood: "HIGH" | "MEDIUM" | "LOW";
}

export interface CompetitiveLandscape {
    direct_competitors: string[];
    competitive_pressure: "HIGH" | "MEDIUM" | "LOW";
    differentiation_needs: string[];
}

export interface KeyStakeholders {
    primary_decision_maker: string;
    influencers: string[];
    decision_making_style: DecisionMakingStyle;
}

export interface ValueProposition {
    primary_value_prop: string;
    supporting_benefits: string[];
    proof_points: string[];
}

export interface OutreachStrategy {
    best_entry_point: string;
    messaging_angle: string;
    timing_recommendation: string;
    channels: string[];
}

export interface SalesIntelligence {
    company_overview: string;
    company_stage: CompanyStage;
    pain_points: CompanyPainPoint[];
    buying_signals: BuyingSignalAnalysis;
    competitive_landscape: CompetitiveLandscape;
    key_stakeholders: KeyStakeholders;
    value_proposition: ValueProposition;
    outreach_strategy: OutreachStrategy;
    deal_complexity: string;
    estimated_deal_size: string;
}

// ============= Outreach Message Types =============

export type OutreachChannel = "linkedin" | "email" | "phone" | "twitter" | "direct_mail";

export interface LinkedInMessage {
    message: string;
    character_count: number;
    personalization_rationale: string[];
}

export interface EmailMessage {
    subject: string;
    body: string;
    personalization_rationale: string[];
}

export interface SequenceStep {
    step_number: number;
    day: number;
    channel: OutreachChannel;
    action: string;
    message_preview: string;
    timing_rationale: string;
}

export interface SequenceStrategy {
    steps: SequenceStep[];
    overall_strategy: string;
    success_factors: string[];
    estimated_response_rate: string;
}

export interface OutreachMessage {
    linkedin_message: LinkedInMessage;
    email_message: EmailMessage;
    sequence_strategy: SequenceStrategy;
    key_insights: string[];
    placeholder_guidance: string;
}

// ============= Common Types =============

export interface ProspectInfo {
    full_name: string | null;
    linkedin_url: string | null;
    headline: string | null;
    location: string | null;
    profile_photo: string | null;
    about: string | null;
    current_role: {
        title: string | null;
        company: string | null;
        seniority?: string | null;  // c-level, vp, director, manager, individual_contributor
        department?: string | null; // Engineering, Sales, Marketing, etc.
    };
    experience_years: number | null;
    education_level: string | null;
    skills: string[];
    industries: string[];
}

export interface CompanyData {
    name?: string;
    website?: string;
    type?: string;
    headquarters?: string;
    employees?: string;
    founded?: string;
    description?: string;
    competitors?: string[];
    [key: string]: any; // Allow additional enriched data fields
}

// ============= Complete Profile Response =============

export interface CompleteProfileResponse {
    // Metadata
    profile_id: string;
    profile_type: ProfileType;
    status: ProfileStatus;
    created_at: string | null;
    updated_at?: string | null;
    error_message: string | null;

    // Profile data
    prospect: ProspectInfo | null;
    company: CompanyData | null;

    // Raw normalized data from backend (includes company_name for company-only profiles)
    normalized_data?: {
        company_only?: boolean;
        company_name?: string;
        [key: string]: any;
    };

    // Personality brief (for LinkedIn profiles)
    psychology_profile: PsychologyProfile | null;
    pitch_recommendation: PitchRecommendation | null;
    personality_brief_id: string | null;

    // Sales intelligence (for company-only profiles)
    sales_intelligence: SalesIntelligence | null;
    sales_intelligence_id: string | null;

    // Outreach messages (for both types)
    outreach_message: OutreachMessage | null;

    // Helper flags
    has_personality_brief: boolean;
    has_sales_intelligence: boolean;
    has_company_data: boolean;
    has_outreach_message: boolean;
}

// ============= Type Guards =============

export function hasPersonalityData(
    profile: CompleteProfileResponse
): profile is CompleteProfileResponse & {
    psychology_profile: PsychologyProfile;
    pitch_recommendation: PitchRecommendation;
} {
    return profile.has_personality_brief &&
        profile.psychology_profile !== null &&
        profile.pitch_recommendation !== null;
}

export function hasSalesIntelligence(
    profile: CompleteProfileResponse
): profile is CompleteProfileResponse & {
    sales_intelligence: SalesIntelligence;
} {
    return profile.has_sales_intelligence &&
        profile.sales_intelligence !== null;
}

export function hasCompanyData(
    profile: CompleteProfileResponse
): profile is CompleteProfileResponse & {
    company: CompanyData;
} {
    return profile.has_company_data &&
        profile.company !== null;
}

export function isPersonalityProfile(
    profile: CompleteProfileResponse
): profile is CompleteProfileResponse & {
    prospect: ProspectInfo;
} {
    return profile.profile_type === "personality" &&
        profile.prospect !== null;
}

export function isCompanySalesProfile(
    profile: CompleteProfileResponse
): boolean {
    return profile.profile_type === "company_sales";
}
