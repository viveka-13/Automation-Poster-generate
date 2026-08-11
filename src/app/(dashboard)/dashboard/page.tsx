import Link from "next/link";
import { PlusCircle, Image as ImageIcon, Briefcase, Zap } from "lucide-react";
import { Card, CardHeader, CardTitle, CardDescription, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";

export const metadata = {
  title: "Dashboard",
};

export default function DashboardPage() {
  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-[var(--color-text)]">
          Welcome back
        </h1>
        <p className="text-[var(--color-text-secondary)] mt-1">
          Here&apos;s what&apos;s happening with your posters today.
        </p>
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Link href="/create">
          <Card hover className="h-full border-[var(--color-primary-subtle)] bg-[var(--color-primary-subtle)] group">
            <CardContent className="p-6 flex flex-col items-center justify-center text-center h-full space-y-4">
              <div className="w-12 h-12 rounded-full bg-[var(--color-primary)] text-white flex items-center justify-center group-hover:scale-110 transition-transform shadow-md">
                <PlusCircle className="w-6 h-6" />
              </div>
              <div>
                <h3 className="font-semibold text-[var(--color-text)]">Create Poster</h3>
                <p className="text-sm text-[var(--color-primary)] mt-1 font-medium">Generate with AI</p>
              </div>
            </CardContent>
          </Card>
        </Link>

        {[
          {
            title: "My Brands",
            description: "Manage 2 saved brands",
            icon: Briefcase,
            href: "/brands",
          },
          {
            title: "Recent Posters",
            description: "View past generations",
            icon: ImageIcon,
            href: "/history",
          },
          {
            title: "API Status",
            description: "All systems operational",
            icon: Zap,
            href: "/settings",
          },
        ].map((action) => (
          <Link key={action.title} href={action.href}>
            <Card hover className="h-full">
              <CardContent className="p-6 flex flex-col items-center justify-center text-center h-full space-y-4">
                <div className="w-12 h-12 rounded-full bg-[var(--color-bg-muted)] text-[var(--color-text-muted)] flex items-center justify-center transition-colors">
                  <action.icon className="w-6 h-6" />
                </div>
                <div>
                  <h3 className="font-semibold text-[var(--color-text)]">{action.title}</h3>
                  <p className="text-sm text-[var(--color-text-secondary)] mt-1">
                    {action.description}
                  </p>
                </div>
              </CardContent>
            </Card>
          </Link>
        ))}
      </div>

      {/* Recent Activity */}
      <div>
        <div className="flex items-center justify-between mb-4">
          <h2 className="text-xl font-bold text-[var(--color-text)]">Recent Activity</h2>
          <Link href="/history">
            <Button variant="ghost" size="sm">
              View all
            </Button>
          </Link>
        </div>
        <Card padding="none" className="overflow-hidden">
          <div className="p-8 text-center bg-[var(--color-surface)]">
            <div className="w-16 h-16 rounded-2xl bg-[var(--color-bg-muted)] text-[var(--color-text-muted)] flex items-center justify-center mx-auto mb-4">
              <ImageIcon className="w-8 h-8 opacity-50" />
            </div>
            <h3 className="text-lg font-medium text-[var(--color-text)] mb-2">No posters generated yet</h3>
            <p className="text-[var(--color-text-secondary)] mb-6 max-w-md mx-auto">
              You haven&apos;t generated any posters yet. Let AI design your first professional poster in seconds.
            </p>
            <Link href="/create">
              <Button leftIcon={<PlusCircle className="w-4 h-4" />}>
                Create First Poster
              </Button>
            </Link>
          </div>
        </Card>
      </div>
    </div>
  );
}
