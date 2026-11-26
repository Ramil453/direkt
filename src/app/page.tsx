import { getProjects } from '@/features/projects/api';
import { getArticles } from '@/features/articles/api';
import Hero from '@/components/sections/Hero';
import Services from '@/components/sections/Services';
import Works from '@/components/sections/Works';
import Clients from '@/components/sections/Clients';
import Offers from '@/components/sections/Offers';
import Blog from '@/components/sections/Blog';
import ProjectStart from '@/components/sections/ProjectStart';

export default async function HomePage() {
  const projects = await getProjects();
  const articles = await getArticles();

  return (
    <>
      <Hero />
      <Services />
      <Works projects={projects} />
      <Clients />
      <Offers />
      <Blog articles={articles} />
      <ProjectStart />
    </>
  );
}
