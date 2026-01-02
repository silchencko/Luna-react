
export async function AddStock (supabase, symbol, userId) {
  await supabase.from('watchlist').insert({symbol: symbol.toUpperCase(), user_id: userId});
}

export async function RemoveStock (supabase, id) {
   await supabase.from('watchlist').delete().eq("id", id)
}

export async function FetchWatchlist (supabase, userId) {
  const { data, error } = await supabase
    .from("watchlist")
    .select('*')
    .eq("user_id", userId);

  if (error) {
    throw new Error(error.message);
  }

  return data;
}
