// Guest-facing reads of the `galleries` table go through two database
// functions instead of a direct table select:
//   get_public_gallery(p_slug)            -> one non-expired gallery, or null
//   get_public_event_galleries(p_event_id) -> non-expired galleries of an event,
//                                            oldest first
// The functions return only the columns a guest page needs. This lets the
// database stop letting anyone with the public key list every gallery.
// They are added by photuna-app migration 037.

export async function getPublicGallery(supabase, slug) {
  if (!slug) return { data: null, error: null };
  const { data, error } = await supabase.rpc("get_public_gallery", { p_slug: slug });
  if (error) return { data: null, error };
  return { data: data && typeof data === "object" ? data : null, error: null };
}

export async function getPublicEventGalleries(supabase, eventId) {
  if (!eventId) return { data: [], error: null };
  const { data, error } = await supabase.rpc("get_public_event_galleries", {
    p_event_id: eventId,
  });
  if (error) return { data: [], error };
  return { data: Array.isArray(data) ? data : [], error: null };
}
