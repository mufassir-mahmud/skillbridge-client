
import ProjectMarketplace from "@/components/projects/ProjectMarketplace";
import Navbar from "@/components/shared/Navbar";
import { getProjects } from "@/lib/api/projects";
export const instant = false;
const ProjectPage = async () => {
  let projects = [];

  try {
    const response = await getProjects();

    projects = Array.isArray(response)
      ? response
      : response?.data || response?.projects || [];
  } catch (error) {
    console.error("Failed to load projects:", error);
  }

  return (
    <div className="min-h-screen bg-[#F4F4FF]">
      {/* Full-width Navbar */}
      <Navbar  />

      {/* Centered Project Content */}
      <main className="w-9/12 mx-auto py-6">
        <ProjectMarketplace projects={projects} />
      </main>
    </div>
  );
};

export default ProjectPage;
