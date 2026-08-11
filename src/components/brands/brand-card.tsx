import Link from "next/link";
import { Edit2 } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";
import { Avatar } from "@/components/ui/avatar";

interface BrandCardProps {
  brand: Record<string, unknown> & {
    id: string;
    name: string;
    industry?: string;
    primary_color?: string;
    secondary_color?: string;
    accent_color?: string;
    description?: string;
    updated_at: string;
    default_logo?: { file_url?: string };
  };
}

export function BrandCard({ brand }: BrandCardProps) {
  const defaultLogo = brand.default_logo?.file_url;

  return (
    <Link href={`/brands/${brand.id}`} className="block group">
      <Card hover className="h-full overflow-hidden flex flex-col">
        {/* Brand Banner (uses primary color) */}
        <div 
          className="h-20 w-full shrink-0 relative"
          style={{ backgroundColor: brand.primary_color || 'var(--color-bg-muted)' }}
        >
          {/* Logo overlapping banner */}
          <div className="absolute -bottom-8 left-6">
            <div className="p-1 bg-[var(--color-surface)] rounded-xl shadow-sm">
              <Avatar 
                src={defaultLogo} 
                fallback={brand.name} 
                size="xl" 
                className="rounded-lg object-contain bg-transparent border border-[var(--color-border)]" 
              />
            </div>
          </div>
        </div>

        <CardContent className="pt-12 pb-6 px-6 flex-1 flex flex-col">
          <div className="flex justify-between items-start mb-2">
            <div>
              <h3 className="font-semibold text-lg text-[var(--color-text)] truncate max-w-[200px]">
                {brand.name}
              </h3>
              {brand.industry && (
                <p className="text-sm text-[var(--color-text-secondary)]">
                  {brand.industry}
                </p>
              )}
            </div>
            
            <div className="flex items-center gap-2">
              <div 
                className="w-4 h-4 rounded-full border border-[var(--color-border)]"
                style={{ backgroundColor: brand.secondary_color }}
                title="Secondary Color"
              />
              <div 
                className="w-4 h-4 rounded-full border border-[var(--color-border)]"
                style={{ backgroundColor: brand.accent_color }}
                title="Accent Color"
              />
            </div>
          </div>
          
          <p className="text-sm text-[var(--color-text-muted)] line-clamp-2 mt-2 flex-1">
            {brand.description || "No description provided."}
          </p>
          
          <div className="mt-4 pt-4 border-t border-[var(--color-border-subtle)] flex items-center justify-between text-xs text-[var(--color-text-muted)]">
            <span>
              Updated {new Date(brand.updated_at).toLocaleDateString()}
            </span>
            <div className="flex gap-2">
              <Edit2 className="w-4 h-4 opacity-0 group-hover:opacity-100 transition-opacity text-[var(--color-primary)]" />
            </div>
          </div>
        </CardContent>
      </Card>
    </Link>
  );
}
