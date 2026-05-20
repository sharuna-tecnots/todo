"use client";

import React, { useEffect, useState } from "react";
import {
    DM_Sans,
    DM_Serif_Display,
} from "next/font/google";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { useParams } from "next/navigation";

const dmSans = DM_Sans({
    subsets: ["latin"],
    variable: "--font-dm-sans",
});

const dmSerif = DM_Serif_Display({
    subsets: ["latin"],
    weight: "400",
    variable: "--font-dm-serif",
});

function Page() {
    


    return (
        <div className="flex min-h-screen items-center justify-center bg-[#faf7ff]">
            <div className="w-[600px] rounded-[32px] border border-[#e8e2f5] bg-white p-7 shadow-[0_20px_80px_rgba(124,92,191,0.08)]">
                
                {/* HEADER */}
                <div className="mb-8">
                    <h2
                        className={`${dmSerif.className} text-3xl text-[#1e1333]`}
                    >
                        Edit Task
                    </h2>

                    <p className="mt-2 text-sm text-[#9985b8]">
                        Update your task details here.
                    </p>
                </div>

                {/* FORM */}
                <form
                    className="space-y-5"
                >
                    {/* TASK TITLE */}
                    <div>
                        <Label>
                            Task Title
                        </Label>

                        <Input
                            type="text"
                            placeholder="Enter your task..."
                            className="mt-2"
                        />
                    </div>

                    {/* DESCRIPTION */}
                    <div>
                        <Label>
                            Task Description
                        </Label>

                        <Textarea
                            placeholder="Description..."
                           
                           
                            className="mt-2"
                        />
                    </div>

                    
                    <div className="flex gap-4">
                        
                        
                        <div className="flex-1">
                            <Label className="mb-2 block">
                                Priority
                            </Label>

                            <select
                                name="priority"
                                
                                className="
                                    w-full
                                    rounded-xl
                                    border
                                    border-[#d8cffa]
                                    bg-white
                                    px-4
                                    py-2.5
                                    text-sm
                                    text-[#1e1333]
                                    shadow-sm
                                    outline-none
                                    transition-all
                                    focus:border-[#8b5cf6]
                                    focus:ring-2
                                    focus:ring-[#c4b5fd]
                                    cursor-pointer
                                "
                            >
                                <option value="">
                                    Select priority
                                </option>

                                <option value="high">
                                    🔴 High
                                </option>

                                <option value="medium">
                                    🟡 Medium
                                </option>

                                <option value="low">
                                    🟢 Low
                                </option>
                            </select>
                        </div>

                        {/* STATUS */}
                        <div className="flex-1">
                            <Label className="mb-2 block">
                                Status
                            </Label>

                            <select
                                name="status"
                               
                                className="
                                    w-full
                                    rounded-xl
                                    border
                                    border-[#d8cffa]
                                    bg-white
                                    px-4
                                    py-2.5
                                    text-sm
                                    text-[#1e1333]
                                    shadow-sm
                                    outline-none
                                    transition-all
                                    focus:border-[#8b5cf6]
                                    focus:ring-2
                                    focus:ring-[#c4b5fd]
                                    cursor-pointer
                                "
                            >
                                <option value="">
                                    Select status
                                </option>

                                <option value="incomplete">
                                    ⭕ Incomplete
                                </option>

                                <option value="progress">
                                    🔄 In Progress
                                </option>

                                <option value="complete">
                                    ✅ Complete
                                </option>
                            </select>
                        </div>
                    </div>

                    {/* BUTTON */}
                    <div className="flex justify-center">
                        <Button variant="add">
                            Update Todo
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    );
}

export default Page;