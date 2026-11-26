
"use client";

import { useMemo, useState } from "react";

import ProjectFilters, {
  defaultProjectFilters,
} from "./ProjectFilters";

import ProjectSearch from "./ProjectSearch";
import ProjectCard from "./ProjectCard";

import {
  BriefcaseBusiness,
  SearchX,
  RotateCcw,
  Sparkles,
} from "lucide-react";

import { Button } from "@heroui/react";

const getDurationGroup = (duration = "") => {
  const value = duration.toLowerCase();

  if (value.includes("ongoing")) {
    return "more-than-6-months";
  }

  const numbers = value.match(/\d+/g)?.map(Number) || [];
  const max = Math.max(...numbers, 0);

  if (value.includes("week")) {
    if (max < 4) return "less-than-1-month";
    if (max <= 13) return "1-3-months";
    if (max <= 26) return "3-6-months";
    return "more-than-6-months";
  }

  if (value.includes("month")) {
    if (max <= 1) return "less-than-1-month";
    if (max <= 3) return "1-3-months";
    if (max <= 6) return "3-6-months";
    return "more-than-6-months";
  }

  return "all";
};

const ProjectMarketplace = ({ projects = [] }) => {
  const [search, setSearch] = useState("");
  const [sortBy, setSortBy] = useState("newest");

  const [filters, setFilters] = useState({
    ...defaultProjectFilters,
    budgetType: [],
    experienceLevel: [],
  });

  // Check whether any filter is active
  const hasActiveFilters =
    search.trim() !== "" ||
    filters.category !== "all" ||
    filters.budgetType.length > 0 ||
    filters.experienceLevel.length > 0 ||
    filters.minBudget !== "" ||
    filters.maxBudget !== "" ||
    filters.duration !== "all";

  // Filter and sort projects
  const filteredProjects = useMemo(() => {
    const query = search.toLowerCase().trim();

    let result = projects.filter((project) => {
      // Search
      const searchableText = [
        project.title,
        project.description,
        project.category,
        project.clientName,
        ...(project.skills || []),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();

      const matchesSearch =
        !query || searchableText.includes(query);

      // Category
      const matchesCategory =
        filters.category === "all" ||
        project.category === filters.category;

      // Project type (multiple selection)
      const matchesType =
        filters.budgetType.length === 0 ||
        filters.budgetType.includes(project.budgetType);

      // Experience level (multiple selection)
      const projectExperience =
        project.experienceLevel === "Beginner"
          ? "Entry level"
          : project.experienceLevel;

      const matchesExperience =
        filters.experienceLevel.length === 0 ||
        filters.experienceLevel.includes(projectExperience);

      // Budget
      const minBudget = Number(project.minBudget || 0);
      const maxBudget = Number(project.maxBudget || 0);

      const matchesMinBudget =
        !filters.minBudget ||
        maxBudget >= Number(filters.minBudget);

      const matchesMaxBudget =
        !filters.maxBudget ||
        minBudget <= Number(filters.maxBudget);

      // Duration
      const matchesDuration =
        filters.duration === "all" ||
        getDurationGroup(project.duration) === filters.duration;

      // Active projects only
      const isActive =
        !project.status || project.status === "active";

      return (
        matchesSearch &&
        matchesCategory &&
        matchesType &&
        matchesExperience &&
        matchesMinBudget &&
        matchesMaxBudget &&
        matchesDuration &&
        isActive
      );
    });

    // Sorting
    result.sort((a, b) => {
      if (sortBy === "newest") {
        return (
          new Date(b.createdAt || 0).getTime() -
          new Date(a.createdAt || 0).getTime()
        );
      }

      if (sortBy === "budget-high") {
        return (
          Number(b.maxBudget || 0) -
          Number(a.maxBudget || 0)
        );
      }

      if (sortBy === "budget-low") {
        return (
          Number(a.minBudget || 0) -
          Number(b.minBudget || 0)
        );
      }

      if (sortBy === "deadline") {
        return (
          new Date(a.deadline || "9999-12-31").getTime() -
          new Date(b.deadline || "9999-12-31").getTime()
        );
      }

      return 0;
    });

    return result;
  }, [projects, search, filters, sortBy]);

  // Reset all filters and search
  const resetAll = () => {
    setSearch("");

    setFilters({
      ...defaultProjectFilters,
      budgetType: [],
      experienceLevel: [],
    });

    setSortBy("newest");
  };

  // Count active projects
  const openProjectsCount = projects.filter(
    (project) => !project.status || project.status === "active"
  ).length;

  return (
    <div className="w-full space-y-8">

      {/* Hero Section */}
      <section className="relative overflow-hidden rounded-3xl border border-[#635BFF]/15 bg-gradient-to-br from-[#635BFF]/10 via-content1 to-[#8B83FF]/5 p-6 sm:p-9">

        <div className="absolute -right-16 -top-20 size-64 rounded-full bg-[#635BFF]/10 blur-3xl" />

        <div className="relative flex flex-col justify-between gap-8 md:flex-row md:items-center">

          <div className="max-w-2xl">

            <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#635BFF]/20 bg-[#635BFF]/10 px-3 py-1.5 text-xs font-bold tracking-wide text-[#635BFF]">
              <Sparkles size={14} />
              Opportunity marketplace
            </div>

            <h1 className="text-3xl font-semibold leading-tight tracking-tight text-foreground sm:text-4xl lg:text-5xl">
              Find your next great{" "}
              <span className="text-[#635BFF]">
                project
              </span>
            </h1>

            <p className="mt-4 max-w-xl text-sm leading-7 text-default-500 sm:text-base">
              Browse work from verified clients and submit
              a proposal that stands out. Discover exciting
              opportunities and grow your freelance career.
            </p>

          </div>

          {/* Open Projects Counter */}
          <div className="relative flex shrink-0 items-center gap-4 rounded-2xl border border-default-200 bg-content1/80 p-5 shadow-sm backdrop-blur-sm">

            <div className="flex size-12 items-center justify-center rounded-xl bg-[#635BFF]/10 text-[#635BFF]">
              <BriefcaseBusiness size={25} />
            </div>

            <div>
              <p className="text-3xl font-extrabold tracking-tight text-foreground">
                {openProjectsCount.toLocaleString("en-US")}
              </p>

              <p className="text-sm font-medium text-default-500">
                Open projects
              </p>
            </div>

          </div>

        </div>
      </section>

      {/* Marketplace Content */}
      <section className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[270px_minmax(0,1fr)]">

        {/* Sidebar Filters */}
        <aside className="self-start">
  <ProjectFilters onApply={setFilters} />
</aside>

        {/* Projects */}
        <main className="min-w-0 space-y-5">

          {/* Heading */}
          <div>
            <h2 className="text-xl font-bold tracking-tight text-foreground">
              Explore projects
            </h2>

            <p className="mt-1 text-sm text-default-400">
              Find projects that match your skills and expertise.
            </p>
          </div>

          {/* Search and Sorting */}
          <ProjectSearch
            search={search}
            onSearchChange={setSearch}
            sortBy={sortBy}
            onSortChange={setSortBy}
          />

          {/* Results Count */}
          <div className="flex items-center justify-between gap-3">

            <p className="text-sm text-default-500">
              Showing{" "}
              <span className="font-bold text-foreground">
                {filteredProjects.length}
              </span>{" "}
              of {openProjectsCount} open projects
            </p>

            {hasActiveFilters && (
              <button
                onClick={resetAll}
                className="flex shrink-0 items-center gap-1.5 text-xs font-semibold text-[#635BFF] transition-colors hover:text-[#5148ed] hover:underline"
              >
                <RotateCcw size={13} />
                Clear all
              </button>
            )}

          </div>

          {/* Project List */}
          {filteredProjects.length > 0 ? (

            <div className="space-y-4">
              {filteredProjects.map((project) => (
                <ProjectCard
                  key={project._id}
                  project={project}
                />
              ))}
            </div>

          ) : (

            /* Empty State */
            <div className="flex min-h-72 flex-col items-center justify-center rounded-2xl border border-dashed border-default-300 bg-content1 px-5 py-10 text-center">

              <div className="mb-4 flex size-16 items-center justify-center rounded-2xl bg-[#635BFF]/10 text-[#635BFF]">
                <SearchX size={30} />
              </div>

              <h3 className="text-lg font-bold text-foreground">
                No projects found
              </h3>

              <p className="mt-2 max-w-sm text-sm leading-6 text-default-400">
                We couldn't find any projects matching your
                search or selected filters. Try changing your
                search criteria.
              </p>

              <Button
                onPress={resetAll}
                className="mt-5 bg-[#635BFF] font-semibold text-white"
                startContent={<RotateCcw size={15} />}
              >
                Reset filters
              </Button>

            </div>

          )}

        </main>
      </section>
    </div>
  );
};

export default ProjectMarketplace;
