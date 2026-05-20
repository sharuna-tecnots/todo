"use client";

import React, { useState } from "react";
import {
    DM_Sans,
    DM_Serif_Display,
} from "next/font/google";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
    Select,
    SelectContent,
    SelectItem,
    SelectTrigger,
    SelectValue,
} from "@/components/ui/select"


const dmSans = DM_Sans({
    subsets: ["latin"],
    variable: "--font-dm-sans",
});

const dmSerif = DM_Serif_Display({
    subsets: ["latin"],
    weight: "400",
    variable: "--font-dm-serif",
});


function page() {
    const [task, setTask] = useState("");
    const [priority, setPriority] = useState("");
    const [status, setStatus] = useState("");

    return (
        <div className="flex items-center justify-center min-h-screen">

            <div className="rounded-[32px] w-150 border border-[#e8e2f5] bg-white p-7 shadow-[0_20px_80px_rgba(124,92,191,0.08)]">
                <div className="mb-8">
                    <h2
                        className={`${dmSerif.className} text-3xl text-[#1e1333]`}
                    >
                        Add Task
                    </h2>

                    <p className="mt-2 text-sm text-[#9985b8]">
                        Add your daily tasks and stay productive.
                    </p>
                </div>

                {/* FORM */}
                <form

                    className="space-y-5"
                >
                    <div>
                        <Label>
                            Task title
                        </Label>

                        <Input
                            type="text"
                            placeholder="Enter your task..."
                            value={task}
                            onChange={(e) =>
                                setTask(e.target.value)
                            }

                        />
                        <Label className="mt-3">
                            Task Description
                        </Label>
                        <Textarea
                            placeholder="description.."
                        ></Textarea>
                    </div>
                 
                          
                            {/* <Select value={priority} onValueChange={setPriority}>
                                <SelectTrigger className="w-full mt-1">
                                    <SelectValue placeholder="Select priority" />
                                </SelectTrigger>
                                <SelectContent>
                                    <SelectItem value="high">🔴 High</SelectItem>
                                    <SelectItem value="medium">🟡 Medium</SelectItem>
                                    <SelectItem value="low">🟢 Low</SelectItem>
                                </SelectContent>
                            </Select> */}
                            <div className="flex gap-4">

                                {/* PRIORITY */}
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
                                        defaultValue=""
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
                                        <option value="" disabled>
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
                   
                    <div className="flex justify-center">
                        <Button
                            variant='add'
                        >
                            Add Todo
                        </Button>
                    </div>
                </form>
            </div>
        </div>
    )
}

export default page