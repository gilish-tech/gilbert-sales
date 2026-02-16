"use client";

import { OutreachMessage } from "@/types/complete-profile";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Copy, Check, Mail, Linkedin, Phone, Calendar } from "lucide-react";
import { useState } from "react";
import { cn } from "@/lib/utils";

interface OutreachMessagesCardProps {
    outreachMessage: OutreachMessage;
}

export function OutreachMessagesCard({ outreachMessage }: OutreachMessagesCardProps) {
    const [copiedItem, setCopiedItem] = useState<string | null>(null);

    const copyToClipboard = async (text: string, itemId: string) => {
        try {
            await navigator.clipboard.writeText(text);
            setCopiedItem(itemId);
            setTimeout(() => setCopiedItem(null), 2000);
        } catch (err) {
            console.error("Failed to copy:", err);
        }
    };

    const getChannelIcon = (channel: string) => {
        switch (channel) {
            case "linkedin":
                return <Linkedin className="h-4 w-4" />;
            case "email":
                return <Mail className="h-4 w-4" />;
            case "phone":
                return <Phone className="h-4 w-4" />;
            default:
                return <Mail className="h-4 w-4" />;
        }
    };

    const highlightPlaceholders = (text: string) => {
        // Highlight placeholders like [Brand A], [metric X], etc.
        const parts = text.split(/(\[.*?\])/g);
        return parts.map((part, index) => {
            if (part.match(/\[.*?\]/)) {
                return (
                    <span key={index} className="bg-yellow-100 dark:bg-yellow-900/30 text-yellow-800 dark:text-yellow-200 px-1 rounded">
                        {part}
                    </span>
                );
            }
            return <span key={index}>{part}</span>;
        });
    };

    return (
        <Card className="w-full">
            <CardHeader>
                <CardTitle className="flex items-center gap-2">
                    <Mail className="h-5 w-5" />
                    AI-Generated Outreach Messages
                </CardTitle>
                <CardDescription>
                    Personalized messaging based on personality profile and company intelligence
                </CardDescription>
            </CardHeader>
            <CardContent>
                {/* Key Insights */}
                {outreachMessage.key_insights && outreachMessage.key_insights.length > 0 && (
                    <div className="mb-6 p-4 bg-blue-50 dark:bg-blue-950/30 rounded-lg border border-blue-200 dark:border-blue-800">
                        <h4 className="font-semibold text-sm text-blue-900 dark:text-blue-100 mb-2">
                            Key Insights
                        </h4>
                        <ul className="space-y-1 text-sm text-blue-800 dark:text-blue-200">
                            {outreachMessage.key_insights.map((insight, index) => (
                                <li key={index} className="flex items-start gap-2">
                                    <span className="text-blue-500 mt-0.5">•</span>
                                    <span>{insight}</span>
                                </li>
                            ))}
                        </ul>
                    </div>
                )}

                {/* Placeholder Guidance */}
                {outreachMessage.placeholder_guidance && (
                    <div className="mb-6 p-3 bg-yellow-50 dark:bg-yellow-950/20 rounded-lg border border-yellow-200 dark:border-yellow-800">
                        <p className="text-sm text-yellow-800 dark:text-yellow-200">
                            <strong>Note:</strong> {outreachMessage.placeholder_guidance}
                        </p>
                    </div>
                )}

                <Tabs defaultValue="linkedin" className="w-full">
                    <TabsList className="grid w-full grid-cols-3">
                        <TabsTrigger value="linkedin">
                            <Linkedin className="h-4 w-4 mr-2" />
                            LinkedIn
                        </TabsTrigger>
                        <TabsTrigger value="email">
                            <Mail className="h-4 w-4 mr-2" />
                            Email
                        </TabsTrigger>
                        <TabsTrigger value="sequence">
                            <Calendar className="h-4 w-4 mr-2" />
                            Sequence
                        </TabsTrigger>
                    </TabsList>

                    {/* LinkedIn Message Tab */}
                    <TabsContent value="linkedin" className="space-y-4">
                        <div className="space-y-3">
                            <div className="flex items-center justify-between">
                                <h4 className="font-semibold text-sm">LinkedIn Message</h4>
                                <Badge variant={outreachMessage.linkedin_message.character_count <= 300 ? "default" : "destructive"}>
                                    {outreachMessage.linkedin_message.character_count} / 300 chars
                                </Badge>
                            </div>

                            <div className="relative">
                                <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700 font-mono text-sm whitespace-pre-wrap">
                                    {highlightPlaceholders(outreachMessage.linkedin_message.message)}
                                </div>
                                <Button
                                    size="sm"
                                    variant="outline"
                                    className="absolute top-2 right-2"
                                    onClick={() => copyToClipboard(outreachMessage.linkedin_message.message, "linkedin")}
                                >
                                    {copiedItem === "linkedin" ? (
                                        <>
                                            <Check className="h-4 w-4 mr-1" />
                                            Copied
                                        </>
                                    ) : (
                                        <>
                                            <Copy className="h-4 w-4 mr-1" />
                                            Copy
                                        </>
                                    )}
                                </Button>
                            </div>

                            {/* Personalization Rationale */}
                            {outreachMessage.linkedin_message.personalization_rationale.length > 0 && (
                                <div className="mt-3">
                                    <h5 className="text-xs font-semibold text-gray-600 dark:text-gray-400 mb-2">
                                        Why this works:
                                    </h5>
                                    <ul className="space-y-1 text-xs text-gray-600 dark:text-gray-400">
                                        {outreachMessage.linkedin_message.personalization_rationale.map((reason, index) => (
                                            <li key={index} className="flex items-start gap-2">
                                                <span className="text-gray-400 mt-0.5">•</span>
                                                <span>{reason}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    </TabsContent>

                    {/* Email Message Tab */}
                    <TabsContent value="email" className="space-y-4">
                        <div className="space-y-3">
                            <div>
                                <h4 className="font-semibold text-sm mb-2">Subject Line</h4>
                                <div className="relative">
                                    <div className="p-3 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700 text-sm">
                                        {highlightPlaceholders(outreachMessage.email_message.subject)}
                                    </div>
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        className="absolute top-2 right-2"
                                        onClick={() => copyToClipboard(outreachMessage.email_message.subject, "email-subject")}
                                    >
                                        {copiedItem === "email-subject" ? (
                                            <Check className="h-4 w-4" />
                                        ) : (
                                            <Copy className="h-4 w-4" />
                                        )}
                                    </Button>
                                </div>
                            </div>

                            <div>
                                <h4 className="font-semibold text-sm mb-2">Email Body</h4>
                                <div className="relative">
                                    <div className="p-4 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700 text-sm whitespace-pre-wrap max-h-96 overflow-y-auto">
                                        {highlightPlaceholders(outreachMessage.email_message.body)}
                                    </div>
                                    <Button
                                        size="sm"
                                        variant="outline"
                                        className="absolute top-2 right-2"
                                        onClick={() => copyToClipboard(outreachMessage.email_message.body, "email-body")}
                                    >
                                        {copiedItem === "email-body" ? (
                                            <>
                                                <Check className="h-4 w-4 mr-1" />
                                                Copied
                                            </>
                                        ) : (
                                            <>
                                                <Copy className="h-4 w-4 mr-1" />
                                                Copy
                                            </>
                                        )}
                                    </Button>
                                </div>
                            </div>

                            {/* Personalization Rationale */}
                            {outreachMessage.email_message.personalization_rationale.length > 0 && (
                                <div className="mt-3">
                                    <h5 className="text-xs font-semibold text-gray-600 dark:text-gray-400 mb-2">
                                        Why this works:
                                    </h5>
                                    <ul className="space-y-1 text-xs text-gray-600 dark:text-gray-400">
                                        {outreachMessage.email_message.personalization_rationale.map((reason, index) => (
                                            <li key={index} className="flex items-start gap-2">
                                                <span className="text-gray-400 mt-0.5">•</span>
                                                <span>{reason}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}
                        </div>
                    </TabsContent>

                    {/* Sequence Tab */}
                    <TabsContent value="sequence" className="space-y-4">
                        <div className="space-y-4">
                            {/* Overall Strategy */}
                            <div className="p-4 bg-purple-50 dark:bg-purple-950/30 rounded-lg border border-purple-200 dark:border-purple-800">
                                <h4 className="font-semibold text-sm text-purple-900 dark:text-purple-100 mb-2">
                                    Overall Strategy
                                </h4>
                                <p className="text-sm text-purple-800 dark:text-purple-200">
                                    {outreachMessage.sequence_strategy.overall_strategy}
                                </p>
                            </div>

                            {/* Success Factors */}
                            {outreachMessage.sequence_strategy.success_factors.length > 0 && (
                                <div className="p-3 bg-green-50 dark:bg-green-950/30 rounded-lg border border-green-200 dark:border-green-800">
                                    <h5 className="text-xs font-semibold text-green-900 dark:text-green-100 mb-2">
                                        Success Factors
                                    </h5>
                                    <ul className="space-y-1 text-xs text-green-800 dark:text-green-200">
                                        {outreachMessage.sequence_strategy.success_factors.map((factor, index) => (
                                            <li key={index} className="flex items-start gap-2">
                                                <span className="text-green-500 mt-0.5">✓</span>
                                                <span>{factor}</span>
                                            </li>
                                        ))}
                                    </ul>
                                </div>
                            )}

                            {/* Estimated Response Rate */}
                            <div className="flex items-center justify-between p-3 bg-blue-50 dark:bg-blue-950/30 rounded-lg border border-blue-200 dark:border-blue-800">
                                <span className="text-sm font-medium text-blue-900 dark:text-blue-100">
                                    Estimated Response Rate
                                </span>
                                <Badge variant="secondary">
                                    {outreachMessage.sequence_strategy.estimated_response_rate}
                                </Badge>
                            </div>

                            {/* Sequence Steps */}
                            <div className="space-y-3">
                                <h4 className="font-semibold text-sm">Sequence Steps</h4>
                                {outreachMessage.sequence_strategy.steps.map((step, index) => (
                                    <div
                                        key={index}
                                        className="relative pl-8 pb-6 last:pb-0"
                                    >
                                        {/* Timeline connector */}
                                        {index < outreachMessage.sequence_strategy.steps.length - 1 && (
                                            <div className="absolute left-3 top-8 bottom-0 w-0.5 bg-gray-200 dark:bg-gray-700" />
                                        )}

                                        {/* Step indicator */}
                                        <div className="absolute left-0 top-1 flex items-center justify-center w-6 h-6 rounded-full bg-primary text-primary-foreground text-xs font-bold">
                                            {step.step_number}
                                        </div>

                                        <div className="space-y-2">
                                            <div className="flex items-center gap-2">
                                                <Badge variant="outline" className="text-xs">
                                                    Day {step.day}
                                                </Badge>
                                                <Badge variant="secondary" className="text-xs flex items-center gap-1">
                                                    {getChannelIcon(step.channel)}
                                                    {step.channel}
                                                </Badge>
                                            </div>

                                            <div>
                                                <p className="font-medium text-sm">{step.action}</p>
                                                <p className="text-xs text-gray-600 dark:text-gray-400 mt-1">
                                                    {step.timing_rationale}
                                                </p>
                                            </div>

                                            {step.message_preview && (
                                                <div className="relative mt-2">
                                                    <div className="p-3 bg-gray-50 dark:bg-gray-900 rounded-lg border border-gray-200 dark:border-gray-700 text-xs">
                                                        {highlightPlaceholders(step.message_preview)}
                                                    </div>
                                                    <Button
                                                        size="sm"
                                                        variant="ghost"
                                                        className="absolute top-1 right-1 h-6 px-2"
                                                        onClick={() => copyToClipboard(step.message_preview, `step-${index}`)}
                                                    >
                                                        {copiedItem === `step-${index}` ? (
                                                            <Check className="h-3 w-3" />
                                                        ) : (
                                                            <Copy className="h-3 w-3" />
                                                        )}
                                                    </Button>
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                ))}
                            </div>
                        </div>
                    </TabsContent>
                </Tabs>
            </CardContent>
        </Card>
    );
}
