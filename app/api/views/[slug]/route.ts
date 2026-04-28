import { NextRequest, NextResponse } from "next/server";
import { supabase } from "@/lib/supabase";

export async function GET(
  _req: NextRequest,
  { params }: { params: { slug: string } }
) {
  const { data, error } = await supabase
    .from("post_views")
    .select("count")
    .eq("slug", params.slug)
    .single();

  if (error && error.code !== "PGRST116") {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  return NextResponse.json({ count: data?.count ?? 0 });
}

export async function POST(
  _req: NextRequest,
  { params }: { params: { slug: string } }
) {
  const { error } = await supabase.rpc("increment_view", {
    post_slug: params.slug,
  });

  if (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }

  const { data } = await supabase
    .from("post_views")
    .select("count")
    .eq("slug", params.slug)
    .single();

  return NextResponse.json({ count: data?.count ?? 1 });
}
