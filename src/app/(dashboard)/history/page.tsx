import { createClient } from "@/lib/supabase/server";
import { Card, CardContent, CardHeader, CardDescription } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Clock, CheckCircle2, XCircle, Image as ImageIcon, Loader2, Download, ExternalLink, RefreshCw, Sparkles, LayoutTemplate } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "History | Poster AI",
  description: "View your previously generated posters.",
};

interface PosterJob {
  id: string;
  input_content: string;
  status: string;
  platform: string;
  created_at: string;
  brand_id: string;
  brands?: { name: string } | null;
  design_specifications?: Array<{
    specification: any;
  }> | null;
  poster_generations?: Array<{
    id: string;
    thumbnail_url?: string | null;
    final_url?: string | null;
    width?: number | null;
    height?: number | null;
    format?: string | null;
    created_at: string;
  }> | null;
}

export default async function HistoryPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return <div>Unauthorized</div>;
  }

  const { data: jobs, error } = await supabase
    .from("poster_jobs")
    .select(`
      id,
      input_content,
      status,
      platform,
      created_at,
      brand_id,
      brands (
        name
      ),
      design_specifications (
        specification
      ),
      poster_generations (
        id,
        thumbnail_url,
        final_url,
        width,
        height,
        format,
        created_at
      )
    `)
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  if (error) {
    console.error("Error fetching history:", error);
    return (
      <div className="p-6">
        <h1 className="text-2xl font-bold tracking-tight mb-2 text-[var(--color-text)]">Generation History</h1>
        <div className="text-red-500 bg-red-50 p-4 rounded-lg">
          Failed to load history. Please try again later.
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col gap-6 animate-fade-in w-full pb-12">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold tracking-tight text-[var(--color-text)]">Generation History</h1>
          <p className="text-[var(--color-text-secondary)]">View and manage your previously generated posters.</p>
        </div>
        <Link href="/create">
          <Button className="gap-2">
            <Sparkles className="w-4 h-4" />
            New Poster
          </Button>
        </Link>
      </div>

      {!jobs || jobs.length === 0 ? (
        <Card className="border-dashed">
          <CardContent className="flex flex-col items-center justify-center py-16 text-center">
            <div className="w-16 h-16 bg-[var(--color-primary-subtle)] rounded-full flex items-center justify-center mb-4">
              <ImageIcon className="w-8 h-8 text-[var(--color-primary)]" />
            </div>
            <h3 className="text-lg font-semibold text-[var(--color-text)] mb-2">No posters generated yet</h3>
            <p className="text-[var(--color-text-secondary)] max-w-sm mb-6">
              Head over to the Create Poster page to generate your first AI-designed marketing poster.
            </p>
            <Link href="/create">
              <Button>Create your first poster</Button>
            </Link>
          </CardContent>
        </Card>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {(jobs as unknown as PosterJob[]).map((job) => {
            const isCompleted = job.status === "completed";
            const isFailed = job.status === "failed";
            const isRendering = job.status === "rendering";
            
            const brandObj = Array.isArray(job.brands) ? job.brands[0] : job.brands;
            const brandName = brandObj?.name || "Unknown Brand";
            
            const generation = job.poster_generations && job.poster_generations.length > 0 
              ? job.poster_generations[0] 
              : null;
              
            const designSpec = job.design_specifications && job.design_specifications.length > 0
              ? job.design_specifications[0].specification
              : null;
              
            const templateName = designSpec?.layoutType || "corporate-hero";
            const enhancedPrompt = designSpec?.enhancedPrompt || "";
              
            const hasFinalUrl = generation && generation.final_url;
            const badgeVariant = isCompleted ? "success" : isFailed ? "error" : "primary";

            return (
              <Card key={job.id} className="overflow-hidden flex flex-col hover:shadow-md transition-shadow">
                <div className="aspect-[4/5] bg-[var(--color-bg-muted)] relative flex items-center justify-center border-b border-[var(--color-border)]">
                  {/* Completed poster with thumbnail */}
                  {isCompleted && hasFinalUrl ? (
                    <Image 
                      src={generation.final_url!} 
                      alt="Generated poster"
                      fill
                      unoptimized={true}
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                  ) : isCompleted ? (
                    <div className="text-center p-6 text-green-500">
                      <CheckCircle2 className="w-12 h-12 mx-auto mb-2 opacity-50" />
                      <p className="text-sm">Completed</p>
                    </div>
                  ) : isFailed ? (
                    <div className="text-center p-6 text-red-400">
                      <XCircle className="w-12 h-12 mx-auto mb-2 opacity-50" />
                      <p className="text-sm">Generation Failed</p>
                    </div>
                  ) : isRendering ? (
                    <div className="text-center p-6 text-[var(--color-primary)]">
                      <Loader2 className="w-12 h-12 mx-auto mb-2 animate-spin opacity-50" />
                      <p className="text-sm font-medium">Rendering Poster…</p>
                    </div>
                  ) : job.status === "designing" ? (
                    <div className="text-center p-6 text-[var(--color-secondary)]">
                      <Loader2 className="w-12 h-12 mx-auto mb-2 animate-spin opacity-50" />
                      <p className="text-sm font-medium">Designing…</p>
                    </div>
                  ) : (
                    <div className="text-center p-6 text-[var(--color-primary)]">
                      <Loader2 className="w-12 h-12 mx-auto mb-2 animate-spin opacity-50" />
                      <p className="text-sm">Processing…</p>
                    </div>
                  )}
                  
                  {/* Status badge */}
                  <div className="absolute top-3 right-3 flex flex-col items-end gap-2">
                    <Badge variant={badgeVariant as "success" | "error" | "primary"} className="shadow-sm">
                      {isCompleted ? (
                        <span className="flex items-center gap-1"><CheckCircle2 className="w-3 h-3" /> Ready</span>
                      ) : isFailed ? (
                        <span className="flex items-center gap-1"><XCircle className="w-3 h-3" /> Failed</span>
                      ) : (
                        <span className="flex items-center gap-1"><Clock className="w-3 h-3" /> {job.status}</span>
                      )}
                    </Badge>
                  </div>
                  
                  {/* Template badge */}
                  {designSpec && (
                    <div className="absolute bottom-3 left-3 flex">
                       <Badge variant="default" className="shadow-sm bg-black/70 text-white border-none text-[10px] uppercase font-bold py-1 px-2 rounded backdrop-blur-md">
                        <LayoutTemplate className="w-3 h-3 mr-1.5 inline" /> 
                        {templateName.replace(/-/g, ' ')}
                      </Badge>
                    </div>
                  )}
                </div>
                
                <CardHeader className="p-4 flex-1">
                  <div className="flex justify-between items-start gap-4 mb-2">
                    <Badge variant="outline" className="text-xs bg-[var(--color-bg)]">
                      {brandName}
                    </Badge>
                    <span className="text-xs text-[var(--color-text-muted)] shrink-0">
                      {new Date(job.created_at).toLocaleDateString()}
                    </span>
                  </div>
                  
                  {/* User Prompt */}
                  <CardDescription className="line-clamp-2 text-xs font-mono text-[var(--color-text-secondary)] mb-2 mt-1">
                    "{job.input_content}"
                  </CardDescription>

                  {/* AI Enhanced Prompt */}
                  {enhancedPrompt && (
                    <div className="mt-2 text-xs text-[var(--color-text)] leading-relaxed italic border-l-2 border-[var(--color-primary)] pl-2">
                      <Sparkles className="w-3 h-3 inline mr-1 text-[var(--color-primary)]" />
                      {enhancedPrompt}
                    </div>
                  )}

                  {/* Action buttons */}
                  <div className="flex gap-2 mt-auto pt-4 w-full">
                    {isCompleted && hasFinalUrl && (
                      <>
                        <Link
                          href={generation.final_url!}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center justify-center flex-1 gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md bg-[var(--color-primary)] text-white hover:bg-[var(--color-primary-hover)] transition-colors"
                        >
                          <ExternalLink className="w-3.5 h-3.5" />
                          View
                        </Link>
                        <a
                          href={generation.final_url!}
                          download={`poster-${job.id.slice(0, 8)}.png`}
                          className="flex items-center justify-center flex-1 gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-[var(--color-border)] text-[var(--color-text)] hover:bg-[var(--color-bg-muted)] transition-colors"
                        >
                          <Download className="w-3.5 h-3.5" />
                          Save
                        </a>
                      </>
                    )}
                    {isFailed && (
                       <Link
                       href={`/create?prompt=${encodeURIComponent(job.input_content)}`}
                       className="flex items-center justify-center w-full gap-1.5 px-3 py-1.5 text-xs font-medium rounded-md border border-[var(--color-border)] text-[var(--color-text)] hover:bg-[var(--color-bg-muted)] transition-colors"
                     >
                       <RefreshCw className="w-3.5 h-3.5" />
                       Try Again
                     </Link>
                    )}
                  </div>
                </CardHeader>
              </Card>
            );
          })}
        </div>
      )}
    </div>
  );
}
