import { fail } from '@sveltejs/kit';
import type { Actions, PageServerLoad } from './$types';
import { addEntry, getEntries, removeEntry } from '#lib/server/guestbook.ts';


export const load: PageServerLoad = async () => {
  return { entries: await getEntries() };
};

export const actions: Actions = {
  add: async ({ request }) => {
    const form = await request.formData();
    const name = String(form.get('name') ?? '').trim();
    const message = String(form.get('message') ?? '').trim();

    if (!name || !message) {
      return fail(400, { name, message, error: 'Vui lòng nhập đủ tên và lời nhắn' });
    }

    if (message.length > 200) {
      return fail(400, { name, message, error: "Lời nhắn tối đa 200 ký tự" });
    }

    await addEntry(name, message);
    return { success: true };
  },

  remove: async ({ request }) => {
    const form = await request.formData();
    const id = Number(form.get('id'));
    await removeEntry(id);
    return { success: true };
  }

};
