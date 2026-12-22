import { useQuery } from "@tanstack/react-query";

const SAMPLE_JOBS = [
    {
        id: "job-1",
        title: "Frontend React Developer",
        company: "CloudPulse Labs",
        location: "Karachi, Pakistan",
        workMode: "Remote",
        salary: "PKR 250k - 350k/mo",
        type: "Full-time",
        postedAt: "2 days ago",
        tags: ["React", "Tailwind CSS", "TanStack Query"],
    },
    {
        id: "job-2",
        title: "Junior UI Engineer",
        company: "PixelCraft Studio",
        location: "Lahore, Pakistan",
        workMode: "Hybrid",
        salary: "PKR 150k - 220k/mo",
        type: "Full-time",
        postedAt: "3 days ago",
        tags: ["JavaScript", "React", "Accessible HTML"],
    },
    {
        id: "job-3",
        title: "Full Stack JavaScript Developer",
        company: "PayBridge Systems",
        location: "Islamabad, Pakistan",
        workMode: "On-site",
        salary: "PKR 320k - 450k/mo",
        type: "Full-time",
        postedAt: "5 days ago",
        tags: ["React", "Node.js", "PostgreSQL"],
    },
    {
        id: "job-4",
        title: "React Performance Specialist",
        company: "NorthStar Commerce",
        location: "Remote (PKT overlap)",
        workMode: "Remote",
        salary: "$2,200 - $3,000/mo",
        type: "Contract",
        postedAt: "1 week ago",
        tags: ["React", "Vite", "TanStack Query"],
    },
];

async function fetchJobs({ signal }) {
    await new Promise((resolve, reject) => {
        const timer = setTimeout(resolve, 250);
        signal?.addEventListener(
            "abort",
            () => {
                clearTimeout(timer);
                reject(new DOMException("Request aborted", "AbortError"));
            },
            { once: true }
        );
    });

    return SAMPLE_JOBS;
}

export function useJobs() {
    return useQuery({
        queryKey: ["jobs"],
        queryFn: fetchJobs,
    });
}