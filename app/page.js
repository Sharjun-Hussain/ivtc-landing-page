import CampusStats from "./sections/CampusOverview";
import CoursePathways from "./sections/CourseCategories";
import LMSLogin from "./sections/LMSLogin";
import StudentRegistration from "./sections/StudentRegistration";
import UpcomingCourses from "./sections/UpcomingCourses";
import HeroWithMegaMenu from "./sections/Hero";
import { fetchPublic } from "@/lib/api";

// Serve a cached page. After an hour, the next visit refreshes it in the background
export const revalidate = 3600;

export const metadata = {
  title: "IVTC Campus | Empower Your Digital Future in Sri Lanka",
  description: "Sri Lanka's premier campus for A/L ICT, HND, and Global Degree Pathways. Master Software Engineering, Data Science, and Cyber Security with expert-led courses.",
};

export default async function Home() {
  const cmsData = (await fetchPublic("cms/home"))?.data;

  return (
    <>
      <HeroWithMegaMenu cmsData={cmsData?.hero} />
      {/* <CampusStats /> */}
      <UpcomingCourses cmsData={cmsData?.upcoming_intakes} />
      <CoursePathways cmsData={cmsData?.pathway_section} />
      {/* <LMSLogin /> */}
      <StudentRegistration cmsData={cmsData?.enrollment} />
    </>
  );
}

