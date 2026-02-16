'use client';

import { CompanyData } from "@/types/complete-profile";
import { motion } from "framer-motion";
import { CompanyDataDisplay } from "./company-data-display";

interface CompanyDataSectionProps {
    company: CompanyData;
}

export function CompanyDataSection({ company }: CompanyDataSectionProps) {
    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
        >
            <CompanyDataDisplay company={company} />
        </motion.div>
    );
}
