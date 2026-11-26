
import Link from "next/link";
import {
  getProjects,
  getProjectsById,
} from "@/lib/api/projects";
import { getUserById } from "@/lib/api/user";
import { notFound } from "next/navigation";
import SaveProjectButton from "../SaveProjectButton";

export const instant = false

const formatPostedTime = (date) => {
  if (!date) return "Recently";

  const diff = Date.now() - new Date(date).getTime();

  if (Number.isNaN(diff)) return "Recently";

  const hours = Math.floor(diff / (1000 * 60 * 60));

  if (hours < 1) return "Less than an hour ago";
  if (hours < 24) return `Posted ${hours} hours ago`;

  const days = Math.floor(hours / 24);

  if (days < 30) return `Posted ${days} days ago`;

  return `Posted ${Math.floor(days / 30)} months ago`;
};

const formatDate = (date) => {
  if (!date) return "Not specified";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "Not specified";
  }

  return parsedDate.toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
  });
};

const formatMoney = (amount) => {
  return Number(amount || 0).toLocaleString("en-US");
};

const ProjectDetailsPage = async ({ params }) => {
  const { id } = await params;

  // Fetch project details
  const project = await getProjectsById(id);

  if (!project) notFound();

  // Fetch client and all projects
  const [user, allProjects] = await Promise.all([
    getUserById(project.clientId),
    getProjects(),
  ]);

  // Find the 3 most recent active projects in the same category
  const similarProjects = (Array.isArray(allProjects) ? allProjects : [])
    .filter(
      (item) =>
        item._id !== project._id &&
        item.category === project.category &&
        item.status === "active"
    )
    .sort(
      (a, b) =>
        new Date(b.createdAt).getTime() -
        new Date(a.createdAt).getTime()
    )
    .slice(0, 3);

  const resources = Array.isArray(project.resources)
    ? project.resources
    : [];

  const skills = Array.isArray(project.skills)
    ? project.skills
    : [];

  const clientName =
    user?.companyName ||
    user?.name ||
    project.clientName ||
    "Client";

  const initials = clientName
    .split(" ")
    .filter(Boolean)
    .map((word) => word[0])
    .join("")
    .slice(0, 2)
    .toUpperCase();

  const budgetType = project.budgetType || "fixed";

  const locationType =
    project.workplace ||
    project.workType ||
    project.locationType ||
    "Not specified";

  const budget = `$${formatMoney(
    project.minBudget
  )} – $${formatMoney(project.maxBudget)}`;

  const categoryUrl = `/projects?category=${encodeURIComponent(
    project.category || ""
  )}`;

  const card =
    "rounded-2xl border border-slate-200 bg-white p-5 shadow-sm dark:border-slate-800 dark:bg-slate-900 sm:p-6";

  const heading =
    "text-lg font-bold text-slate-900 dark:text-white";

  const muted = "text-slate-500 dark:text-slate-400";

  const divider = "border-slate-100 dark:border-slate-800";

  const value = "font-semibold text-slate-800 dark:text-slate-200";

  return (
    <main className="min-h-screen bg-[#F7F8FB] py-8 dark:bg-slate-950">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">

        {/* Breadcrumb */}
        <div className="mb-5 flex flex-wrap items-center gap-2 text-sm">
          <Link
            href="/projects"
            className={`${muted} transition hover:text-[#635BFF]`}
          >
            Projects
          </Link>

          <span className="text-slate-400">/</span>

          <Link
            href={categoryUrl}
            className="font-medium text-[#635BFF] hover:underline"
          >
            {project.category}
          </Link>
        </div>

        {/* Project Title */}
        <div className="mb-8">
          <h1 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-white md:text-3xl">
            {project.title}
          </h1>

          <p className={`mt-2 text-sm ${muted}`}>
            Project details and client information
          </p>
        </div>

        {/* Main Layout */}
        <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-3 lg:gap-7">

          {/* LEFT COLUMN */}
          <div className="min-w-0 space-y-6 lg:col-span-2">

            {/* Project Information Card */}
            <section className={card}>

              {/* Status and Posted Time */}
              <div className="flex flex-wrap items-center justify-between gap-3">
                <span className="rounded-full bg-emerald-50 px-3 py-1.5 text-xs font-semibold text-emerald-700 dark:bg-emerald-500/10 dark:text-emerald-400">
                  <span className="mr-1">●</span>
                  {project.status === "active"
                    ? "Open for proposals"
                    : project.status}
                </span>

                <span className={`text-sm ${muted}`}>
                  {formatPostedTime(project.createdAt)}
                </span>
              </div>

              {/* Project Meta */}
              <div
                className={`mt-7 grid grid-cols-2 gap-5 border-b pb-7 sm:grid-cols-4 ${divider}`}
              >
                <div>
                  <p className={`text-xs ${muted}`}>Budget type</p>
                  <p className={`mt-2 capitalize ${value}`}>
                    {budgetType}
                  </p>
                </div>

                <div>
                  <p className={`text-xs ${muted}`}>Duration</p>
                  <p className={`mt-2 ${value}`}>
                    {project.duration || "Not specified"}
                  </p>
                </div>

                <div>
                  <p className={`text-xs ${muted}`}>
                    Experience level
                  </p>
                  <p className={`mt-2 ${value}`}>
                    {project.experienceLevel || "Not specified"}
                  </p>
                </div>

                <div>
                  <p className={`text-xs ${muted}`}>Workplace</p>
                  <p className={`mt-2 capitalize ${value}`}>
                    {locationType}
                  </p>
                </div>
              </div>

              {/* Description */}
              <div className={`border-b py-7 ${divider}`}>
                <h2 className={heading}>
                  Project description
                </h2>

                <p className={`mt-4 whitespace-pre-line text-sm leading-7 ${muted}`}>
                  {project.description || "No description provided."}
                </p>
              </div>

              {/* Skills */}
              <div className={`border-b py-7 ${divider}`}>
                <h2 className={heading}>
                  Skills and expertise
                </h2>

                {skills.length > 0 ? (
                  <div className="mt-4 flex flex-wrap gap-2">
                    {skills.map((skill, index) => (
                      <span
                        key={`${skill}-${index}`}
                        className="rounded-lg border border-violet-100 bg-violet-50 px-3 py-2 text-sm font-medium text-violet-700 dark:border-violet-500/20 dark:bg-violet-500/10 dark:text-violet-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                ) : (
                  <p className={`mt-4 text-sm ${muted}`}>
                    No specific skills listed.
                  </p>
                )}
              </div>

              {/* Attachments */}
              {resources.length > 0 && (
                <div className="pt-7">
                  <h2 className={heading}>
                    Attachments
                  </h2>

                  <div className="mt-4 space-y-3">
                    {resources.map((resource, index) => (
                      <a
                        key={resource.url || index}
                        href={resource.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="flex items-center justify-between gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-[#635BFF] hover:bg-slate-50 dark:border-slate-700 dark:hover:bg-slate-800"
                      >
                        <div className="min-w-0">
                          <p className="font-semibold capitalize text-slate-800 dark:text-slate-200">
                            {resource.type || "Project resource"}
                          </p>

                          <p className={`mt-1 text-xs ${muted}`}>
                            View attachment
                          </p>
                        </div>

                        <span className="shrink-0 text-sm font-semibold text-[#635BFF]">
                          Open ↗
                        </span>
                      </a>
                    ))}
                  </div>
                </div>
              )}

            </section>
          </div>

          {/* RIGHT COLUMN */}
          <aside className="flex min-w-0 flex-col gap-6">

            {/* Budget Card */}
            <section className={card}>

              <p className={`text-sm font-medium ${muted}`}>
                Client's budget
              </p>

              <h2 className="mt-2 break-words text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl">
                {budget}
              </h2>

              <p className={`mt-2 text-sm capitalize ${muted}`}>
                {budgetType === "fixed" ? "Fixed price" : "Hourly rate"}
              </p>

              {/* Actions */}
              <div className="mt-6 space-y-3">
                <Link
                  href={`/projects/${project._id}/proposal`}
                  className="block rounded-xl bg-[#635BFF] px-4 py-3 text-center text-sm font-bold text-white transition hover:bg-[#5148e5] focus:outline-none focus:ring-2 focus:ring-[#635BFF] focus:ring-offset-2 dark:focus:ring-offset-slate-900"
                >
                  Submit a proposal
                </Link>

                <SaveProjectButton />
              </div>

              {/* Payment Protection */}
              <div className="mt-5 rounded-xl bg-emerald-50 p-3 text-center dark:bg-emerald-500/10">
                <p className="text-sm font-semibold text-emerald-700 dark:text-emerald-400">
                  ✓ Payments protected by SkillBridge
                </p>
              </div>

              {/* Proposal Statistics */}
              <div
                className={`mt-6 grid grid-cols-3 gap-2 border-t pt-5 text-center ${divider}`}
              >
                <div>
                  <p className="text-xl font-bold text-slate-900 dark:text-white">
                    {project.proposalsCount ?? 0}
                  </p>
                  <p className={`mt-1 text-xs ${muted}`}>
                    Proposals
                  </p>
                </div>

                <div>
                  <p className="text-xl font-bold text-slate-900 dark:text-white">
                    {project.interviewingCount ?? 0}
                  </p>
                  <p className={`mt-1 text-xs ${muted}`}>
                    Interviewing
                  </p>
                </div>

                <div>
                  <p className="text-xl font-bold text-slate-900 dark:text-white">
                    {project.invitesSent ?? 0}
                  </p>
                  <p className={`mt-1 text-xs ${muted}`}>
                    Invites sent
                  </p>
                </div>
              </div>
            </section>

            {/* About Client */}
            <section className={card}>

              <h2 className={heading}>
                About the client
              </h2>

              {/* Client Profile */}
              <div className="mt-5 flex items-center gap-3">
                <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-violet-100 text-lg font-bold text-violet-700 dark:bg-violet-500/10 dark:text-violet-300">
                  {initials}
                </div>

                <div className="min-w-0">
                  <h3 className="truncate font-bold text-slate-900 dark:text-white">
                    {clientName}
                  </h3>

                  <p className="mt-1 text-sm text-amber-500">
                    ★ {user?.rating ?? "New client"}
                    {user?.reviewCount != null &&
                      ` · ${user.reviewCount} reviews`}
                  </p>
                </div>
              </div>

              {/* Client Information */}
              <div className={`mt-6 space-y-5 border-t pt-5 ${divider}`}>

                <div className="flex items-center justify-between gap-3">
                  <span className={`text-sm ${muted}`}>
                    Payment method
                  </span>

                  <span
                    className={`text-right text-sm font-semibold ${
                      user?.paymentVerified
                        ? "text-emerald-600 dark:text-emerald-400"
                        : "text-slate-500 dark:text-slate-400"
                    }`}
                  >
                    {user?.paymentVerified
                      ? "✓ Verified"
                      : "Not verified"}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className={`text-sm ${muted}`}>
                    Projects posted
                  </span>

                  <span className={value}>
                    {user?.projectsPosted ?? "—"}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className={`text-sm ${muted}`}>
                    Total spent
                  </span>

                  <span className={value}>
                    {user?.totalSpent != null
                      ? `$${formatMoney(user.totalSpent)}`
                      : "—"}
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <span className={`text-sm ${muted}`}>
                    Location
                  </span>

                  <span className={`max-w-[55%] text-right ${value}`}>
                    {user?.location || user?.country || "Not specified"}
                  </span>
                </div>
              </div>

              {/* Member Since */}
              <p className={`mt-5 border-t pt-5 text-xs ${divider} ${muted}`}>
                Member since {formatDate(user?.createdAt)}
              </p>

            </section>
          </aside>
        </div>

        {/* Similar Projects */}
        <section className="mt-10">

          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white">
                Similar projects
              </h2>

              <p className={`mt-1 text-sm ${muted}`}>
                More opportunities in {project.category}
              </p>
            </div>

            <Link
              href={categoryUrl}
              className="text-sm font-semibold text-[#635BFF] hover:underline"
            >
              View all →
            </Link>
          </div>

          {similarProjects.length > 0 ? (
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3">
              {similarProjects.map((item) => (
                <Link
                  key={item._id}
                  href={`/projects/${item._id}`}
                  className="group flex min-w-0 flex-col rounded-2xl border border-slate-200 bg-white p-5 shadow-sm transition duration-200 hover:-translate-y-1 hover:border-[#635BFF] hover:shadow-md dark:border-slate-800 dark:bg-slate-900"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="rounded-full bg-violet-50 px-3 py-1 text-xs font-medium text-violet-700 dark:bg-violet-500/10 dark:text-violet-300">
                      {item.category}
                    </span>

                    <span className={`shrink-0 text-xs ${muted}`}>
                      {formatPostedTime(item.createdAt)}
                    </span>
                  </div>

                  <h3 className="mt-5 line-clamp-2 text-lg font-bold text-slate-900 transition group-hover:text-[#635BFF] dark:text-white">
                    {item.title}
                  </h3>

                  <div className="mt-4 flex flex-wrap gap-2">
                    {(item.skills || []).slice(0, 3).map((skill, index) => (
                      <span
                        key={`${skill}-${index}`}
                        className="rounded-md bg-slate-100 px-2 py-1 text-xs text-slate-600 dark:bg-slate-800 dark:text-slate-300"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div
                    className={`mt-5 flex items-center justify-between gap-3 border-t pt-4 ${divider}`}
                  >
                    <div className="min-w-0">
                      <p className={`text-xs ${muted}`}>
                        {item.budgetType === "fixed"
                          ? "Fixed price"
                          : "Hourly rate"}
                      </p>

                      <p className="mt-1 break-words font-bold text-slate-900 dark:text-white">
                        ${formatMoney(item.minBudget)}
                        {" – "}
                        ${formatMoney(item.maxBudget)}
                      </p>
                    </div>

                    <span className="shrink-0 text-sm font-semibold text-[#635BFF]">
                      View →
                    </span>
                  </div>
                </Link>
              ))}
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-slate-300 bg-white p-10 text-center dark:border-slate-700 dark:bg-slate-900">
              <h3 className="font-semibold text-slate-700 dark:text-slate-200">
                No similar projects yet
              </h3>

              <p className={`mt-2 text-sm ${muted}`}>
                Check back later for more opportunities.
              </p>
            </div>
          )}
        </section>

      </div>
    </main>
  );
};

export default ProjectDetailsPage;
