import type { APIRoute, GetStaticPaths } from 'astro';
import { allRecipes, type Recipe } from '../../lib/recipes';
import { meta } from '../../lib/categories';
import { renderCard } from '../../lib/og';

export const getStaticPaths: GetStaticPaths = async () => {
  const recipes = await allRecipes();
  return [
    ...recipes.map((r) => ({ params: { slug: r.slug }, props: { recipe: r } })),
    { params: { slug: 'default' }, props: { recipe: null } },
  ];
};

export const GET: APIRoute = async ({ props }) => {
  const r = props.recipe as Recipe | null;
  const png = r
    ? await renderCard({
        title: r.data.title,
        category: r.data.category,
        image: r.data.image,
        tags: [meta(r.data.category).label, r.data.cookTime && `Cook ${r.data.cookTime}`, `Serves ${r.data.servings}`].filter(Boolean) as string[],
      })
    : await renderCard({ title: 'Low, slow & made at home.', tags: ['Smoking', 'Baking', 'Cooking'], eyebrow: 'Connolly Recipes', category: 'smoking' });
  return new Response(png, { headers: { 'Content-Type': 'image/png' } });
};
