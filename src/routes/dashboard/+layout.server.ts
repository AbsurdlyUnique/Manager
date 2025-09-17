import type { LayoutServerLoad } from './$types';
import { redirect } from '@sveltejs/kit';

export const load: LayoutServerLoad = async ({ locals }) => {
  if (!locals.user) {
    throw redirect(302, '/login');
  }
  console.log(locals.user);
  console.log(locals.session);
  return { user: locals.user, session: locals.session };
};
