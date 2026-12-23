
import { useState } from "react";
import { motion } from "framer-motion";

import {
    FaProjectDiagram,
    FaNetworkWired,
    FaArrowDown,
    FaCheckCircle,
    FaShieldAlt,
    FaGlobe,
    FaDatabase,
    FaBrain,
    FaCodeBranch,
    FaCogs,
    FaChartLine,
} from "react-icons/fa";

// AI Automation Pipeline Stages
const pipelineSteps = [
    {
        id: "trigger",
        number: "01",
        title: "Trigger & Data Ingestion",
        subtitle: "Event Collection Layer",
        description:
            "Automatically collect incoming data from multiple digital platforms and external services.",
        input: "Website Forms, WhatsApp, Webhooks",
        process: "Event Detection & Data Capture",
        output: "Structured Incoming Data",
        icon: <FaGlobe />,
        color: "from-blue-500 to-cyan-500",
        tag: "INPUT LAYER",
    },
    {
        id: "validation",
        number: "02",
        title: "Data Validation",
        subtitle: "Processing & Validation",
        description:
            "Validate, clean, normalize and organize incoming information before further processing.",
        input: "Raw JSON & User Data",
        process: "Schema Validation & Filtering",
        output: "Clean Structured Data",
        icon: <FaDatabase />,
        color: "from-indigo-500 to-blue-600",
        tag: "DATA LAYER",
    },
    {
        id: "ai",
        number: "03",
        title: "AI Agent Intelligence",
        subtitle: "Intelligent Decision Engine",
        description:
            "Use AI models, contextual knowledge and intelligent prompts to understand requests and generate decisions.",
        input: "Validated Context & User Intent",
        process: "LLM, RAG & Prompt Engineering",
        output: "AI Generated Decisions",
        icon: <FaBrain />,
        color: "from-purple-500 to-pink-500",
        tag: "AI ENGINE",
    },
    {
        id: "routing",
        number: "04",
        title: "Workflow Orchestration",
        subtitle: "Logic & Decision Routing",
        description:
            "Execute conditional logic, manage workflow branches and route tasks to the appropriate services.",
        input: "AI Decisions & Business Rules",
        process: "Conditional Logic & Task Routing",
        output: "Execution Instructions",
        icon: <FaCodeBranch />,
        color: "from-orange-500 to-amber-500",
        tag: "LOGIC LAYER",
    },
    {
        id: "execution",
        number: "05",
        title: "Automated Execution",
        subtitle: "API & Service Integration",
        description:
            "Connect external platforms and execute automated actions across business applications.",
        input: "Workflow Instructions",
        process: "API Calls & System Integration",
        output: "Completed Automated Tasks",
        icon: <FaCogs />,
        color: "from-emerald-500 to-teal-500",
        tag: "ACTION LAYER",
    },
    {
        id: "monitoring",
        number: "06",
        title: "Monitoring & Reporting",
        subtitle: "Observability & Analytics",
        description:
            "Track workflow execution, capture errors, maintain logs and generate operational reports.",
        input: "Execution Results",
        process: "Logging, Error Handling & Analytics",
        output: "Reports & Notifications",
        icon: <FaChartLine />,
        color: "from-rose-500 to-red-500",
        tag: "MONITORING",
    },
];

export default function AutomationShowcase() {
    const [selectedBug, setSelectedBug] = useState(0);

    return (
        <section className="relative mb-12 overflow-hidden rounded-[2rem] border border-slate-200 bg-white/90 p-5 shadow-2xl dark:border-white/10 dark:bg-[#0b0614]/95 sm:p-8 lg:p-10">

            {/* Background Effects */}
            <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-orange-500/10 blur-[100px]" />

            <div className="pointer-events-none absolute -bottom-20 -left-20 h-64 w-64 rounded-full bg-blue-500/10 blur-[100px]" />

            {/* Header */}
            <div className="relative z-10 mb-10 flex flex-col justify-between gap-5 lg:flex-row lg:items-center">

                <div className="flex items-center gap-4">

                    <div className="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br from-orange-500 to-red-500 text-2xl text-white shadow-lg shadow-orange-500/20">
                        <FaProjectDiagram />
                    </div>

                    <div>
                        <h3 className="text-xl font-extrabold text-[#000b69] dark:text-white md:text-2xl">
                            Live AI Automation Pipeline Graph
                        </h3>

                        <p className="mt-1 text-xs text-gray-500 dark:text-gray-400 sm:text-sm">
                            End-to-end intelligent workflow architecture
                        </p>
                    </div>

                </div>

                <div className="flex flex-wrap items-center gap-3">

                    <span className="flex items-center gap-2 rounded-full border border-emerald-500/20 bg-emerald-500/10 px-4 py-2 text-xs font-bold text-emerald-500">

                        <motion.span
                            animate={{ opacity: [1, 0.3, 1] }}
                            transition={{ duration: 1.5, repeat: Infinity }}
                            className="h-2 w-2 rounded-full bg-emerald-500"
                        />

                        EVENT-DRIVEN WORKFLOW
                    </span>

                    <span className="rounded-full border border-orange-500/20 bg-orange-500/10 px-4 py-2 text-xs font-bold text-orange-500">
                        06 PROCESSING STAGES
                    </span>

                </div>
            </div>

            {/* Pipeline Introduction */}
            <div className="relative z-10 mb-8 rounded-2xl border border-orange-500/15 bg-orange-500/5 p-5">

                <div className="flex items-start gap-3">

                    <FaNetworkWired className="mt-1 shrink-0 text-xl text-orange-500" />

                    <div>
                        <h4 className="mb-1 font-bold text-[#000b69] dark:text-white">
                            Intelligent Automation Architecture
                        </h4>

                        <p className="text-xs leading-6 text-gray-500 dark:text-gray-400 sm:text-sm">
                            A structured workflow that connects data ingestion, AI-powered
                            decision making, business logic, automated execution and
                            real-time monitoring into one integrated process.
                        </p>
                    </div>

                </div>
            </div>

            {/* Pipeline Cards */}
            <div className="relative z-10 grid grid-cols-1 gap-5 sm:grid-cols-2 xl:grid-cols-3">

                {pipelineSteps.map((step, idx) => (

                    <motion.div
                        key={step.id}
                        initial={{ opacity: 0, y: 25 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true, amount: 0.15 }}
                        transition={{
                            duration: 0.5,
                            delay: idx * 0.1,
                        }}
                        whileHover={{
                            y: -7,
                            transition: { duration: 0.25 },
                        }}
                        className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-slate-50/80 p-5 shadow-sm transition-colors duration-300 hover:border-orange-500/40 hover:bg-white dark:border-white/10 dark:bg-white/[0.035] dark:hover:bg-white/[0.07]"
                    >

                        {/* Animated Top Border */}
                        <motion.div
                            animate={{ x: ["-100%", "100%"] }}
                            transition={{
                                duration: 3,
                                repeat: Infinity,
                                ease: "linear",
                                delay: idx * 0.4,
                            }}
                            className={`absolute left-0 top-0 h-[2px] w-full bg-gradient-to-r ${step.color}`}
                        />

                        {/* Card Header */}
                        <div className="mb-5 flex items-center justify-between">

                            <span className="font-mono text-sm font-black tracking-widest text-orange-500">
                                STEP_{step.number}
                            </span>

                            <span className="rounded-md border border-slate-200 bg-white px-2.5 py-1 text-[9px] font-bold tracking-wider text-gray-500 dark:border-white/10 dark:bg-white/5 dark:text-gray-400">
                                {step.tag}
                            </span>

                        </div>

                        {/* Icon and Title */}
                        <div className="mb-5 flex items-start gap-4">

                            <motion.div
                                animate={{ y: [0, -5, 0] }}
                                transition={{
                                    duration: 3 + idx * 0.3,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                }}
                                className={`flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-gradient-to-br ${step.color} text-2xl text-white shadow-lg`}
                            >
                                {step.icon}
                            </motion.div>

                            <div className="min-w-0">

                                <h4 className="text-base font-extrabold leading-snug text-[#000b69] dark:text-white">
                                    {step.title}
                                </h4>

                                <p className="mt-1 text-[11px] font-semibold text-orange-500">
                                    {step.subtitle}
                                </p>

                            </div>
                        </div>

                        {/* Description */}
                        <p className="mb-5 min-h-[60px] text-xs leading-6 text-gray-500 dark:text-gray-400">
                            {step.description}
                        </p>

                        {/* Technical Details */}
                        <div className="mt-auto space-y-3 rounded-xl border border-slate-200/70 bg-white/70 p-4 dark:border-white/10 dark:bg-black/20">

                            <div>
                                <p className="mb-1 text-[9px] font-extrabold tracking-widest text-blue-500">
                                    INPUT
                                </p>

                                <p className="text-xs leading-5 text-gray-600 dark:text-gray-300">
                                    {step.input}
                                </p>
                            </div>

                            <div className="flex items-center gap-2 text-gray-400">
                                <div className="h-px flex-1 bg-slate-200 dark:bg-white/10" />
                                <FaArrowDown className="text-[10px] text-orange-500" />
                                <div className="h-px flex-1 bg-slate-200 dark:bg-white/10" />
                            </div>

                            <div>
                                <p className="mb-1 text-[9px] font-extrabold tracking-widest text-purple-500">
                                    PROCESSING
                                </p>

                                <p className="text-xs leading-5 text-gray-600 dark:text-gray-300">
                                    {step.process}
                                </p>
                            </div>

                            <div className="flex items-center gap-2 text-gray-400">
                                <div className="h-px flex-1 bg-slate-200 dark:bg-white/10" />
                                <FaArrowDown className="text-[10px] text-orange-500" />
                                <div className="h-px flex-1 bg-slate-200 dark:bg-white/10" />
                            </div>

                            <div>
                                <p className="mb-1 text-[9px] font-extrabold tracking-widest text-emerald-500">
                                    OUTPUT
                                </p>

                                <div className="flex items-start gap-2">
                                    <FaCheckCircle className="mt-0.5 shrink-0 text-xs text-emerald-500" />

                                    <p className="text-xs font-semibold leading-5 text-gray-700 dark:text-gray-200">
                                        {step.output}
                                    </p>
                                </div>
                            </div>

                        </div>

                        {/* Bottom Indicator */}
                        <div className="mt-5 flex items-center justify-between">

                            <span className="text-[10px] font-medium text-gray-400">
                                PIPELINE NODE {step.number}
                            </span>

                            <div className={`h-2 w-2 rounded-full bg-gradient-to-r ${step.color} shadow-sm`} />

                        </div>

                    </motion.div>

                ))}

            </div>

            {/* Pipeline Completion Footer */}
            <div className="relative z-10 mt-8 overflow-hidden rounded-2xl border border-emerald-500/20 bg-emerald-500/5 p-5">

                <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">

                    <div className="flex items-center gap-3">

                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-emerald-500/15 text-xl text-emerald-500">
                            <FaShieldAlt />
                        </div>

                        <div>
                            <h4 className="text-sm font-bold text-[#000b69] dark:text-white">
                                Reliable Automation Architecture
                            </h4>

                            <p className="mt-1 text-xs text-gray-500 dark:text-gray-400">
                                Designed with validation, error handling and monitoring.
                            </p>
                        </div>

                    </div>

                    <span className="flex items-center gap-2 rounded-full bg-emerald-500/10 px-4 py-2 text-xs font-bold text-emerald-500">
                        <FaCheckCircle />
                        END-TO-END WORKFLOW
                    </span>

                </div>

            </div>

        </section>
    );
}
