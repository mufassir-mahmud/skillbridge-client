
import Link from "next/link";
import {
  Card,
  
  Button,
  Chip,
} from "@heroui/react";

import {
  ArrowUpRight,
  Clock,
  Wallet,
  BriefcaseBusiness,
  UserRound,
  CalendarDays,
  FileText,
} from "lucide-react";

const getTimeAgo = (date) => {
  if (!date) return "Recently posted";

  const timestamp = new Date(date).getTime();

  if (Number.isNaN(timestamp)) return "Recently posted";

  const minutes = Math.max(
    0,
    Math.floor((Date.now() - timestamp) / 60000)
  );

  if (minutes < 60) return `${minutes}m ago`;

  const hours = Math.floor(minutes / 60);

  if (hours < 24) return `${hours}h ago`;

  const days = Math.floor(hours / 24);

  if (days < 30) return `${days}d ago`;

  return `${Math.floor(days / 30)}mo ago`;
};

const ProjectCard = ({ project }) => {
  const minBudget = Number(project.minBudget || 0).toLocaleString("en-US");
  const maxBudget = Number(project.maxBudget || 0).toLocaleString("en-US");

  const budget =
    project.budgetType === "hourly"
      ? `$${minBudget} – $${maxBudget}/hr`
      : `$${minBudget} – $${maxBudget}`;

  const proposalCount =
    project.proposalCount ?? project.proposals?.length ?? 0;

  return (
    <Card
      shadow="none"
      className="group w-full rounded-2xl border border-default-200 bg-content1 transition-all duration-300 hover:-translate-y-1 hover:border-[#635BFF]/40 hover:shadow-lg hover:shadow-[#635BFF]/5"
    >
      

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex flex-wrap items-center gap-2">
            <Chip
              size="sm"
              variant="flat"
              className="bg-[#635BFF]/10 font-semibold text-[#635BFF]"
            >
              {project.category}
            </Chip>

            <span className="text-xs text-default-400">
              {getTimeAgo(project.createdAt)}
            </span>
          </div>

          <Chip
            size="sm"
            variant="dot"
            color="success"
            className="border-none capitalize"
          >
            {project.status || "active"}
          </Chip>
        </div>

        <div className="space-y-2">
          <Link
            href={`/projects/${project._id}`}
            className="text-lg font-bold tracking-tight text-foreground transition-colors group-hover:text-[#635BFF] sm:text-xl"
          >
            {project.title}
          </Link>

          <p className="line-clamp-2 text-sm leading-7 text-default-500">
            {project.description}
          </p>
        </div>

        <div className="flex flex-wrap gap-2">
          {project.skills?.slice(0, 5).map((skill) => (
            <Chip
              key={skill}
              size="sm"
              variant="flat"
              className="bg-default-100 text-default-600"
            >
              {skill}
            </Chip>
          ))}

          {project.skills?.length > 5 && (
            <Chip size="sm" variant="flat">
              +{project.skills.length - 5} more
            </Chip>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4 rounded-xl bg-default-50 p-4 sm:grid-cols-3">

          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs text-default-400">
              <Wallet size={15} />
              Project budget
            </div>

            <p className="text-sm font-bold text-foreground">
              {budget}
            </p>

            <p className="text-xs capitalize text-default-400">
              {project.budgetType} price
            </p>
          </div>

          <div className="space-y-1">
            <div className="flex items-center gap-2 text-xs text-default-400">
              <Clock size={15} />
              Duration
            </div>

            <p className="text-sm font-bold text-foreground">
              {project.duration || "Not specified"}
            </p>

            <p className="text-xs text-default-400">
              Estimated timeline
            </p>
          </div>

          <div className="col-span-2 space-y-1 sm:col-span-1">
            <div className="flex items-center gap-2 text-xs text-default-400">
              <FileText size={15} />
              Proposals
            </div>

            <p className="text-sm font-bold text-foreground">
              {proposalCount}
            </p>

            <p className="text-xs text-default-400">
              Submitted proposals
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-default-200 pt-4">

          <div className="flex min-w-0 items-center gap-3">
            <div className="flex size-10 shrink-0 items-center justify-center rounded-full bg-[#635BFF]/10 text-sm font-bold text-[#635BFF]">
              {project.clientName?.charAt(0)?.toUpperCase() || "C"}
            </div>

            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-foreground">
                {project.clientName || "Client"}
              </p>

              <p className="flex items-center gap-1 text-xs text-default-400">
                <UserRound size={12} />
                Project client
              </p>
            </div>
          </div>
          <Link href={`/projects/${project._id}`}>
           <Button
            
           
            endContent={<ArrowUpRight size={16} />}
            className="rounded-xl bg-[#635BFF] font-semibold text-white shadow-md shadow-[#635BFF]/20 hover:bg-[#5148ed]"
          >
            View Project
          </Button>
          </Link>
         

        </div>

      
    </Card>
  );
};

export default ProjectCard;
