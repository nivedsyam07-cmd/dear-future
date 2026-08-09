import { useCapsule } from "@/lib/use-capsule";
import { Flame, PieChart as PieChartIcon } from "lucide-react";
import {
  PieChart,
  Pie,
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  Cell,
} from "recharts";

const OUTCOME_COLORS = {
  came_true: "hsl(350 50% 55%)",
  partially: "hsl(35 75% 58%)",
  didnt_happen: "hsl(162 35% 52%)",
};

export default function Insights() {
  const { revealedEntries, streak } = useCapsule();

  if (revealedEntries.length === 0) {
    return (
      <div className="flex-1 flex flex-col pt-8 px-6 pb-6">
        <header className="mb-8 text-center">
          <h1 className="text-2xl font-serif font-medium text-foreground">
            Insights
          </h1>
          <p className="text-muted-foreground mt-1 text-sm">
            Patterns in your predictions.
          </p>
        </header>
        <div className="flex-1 flex flex-col items-center justify-center text-center">
          <div className="w-20 h-20 bg-muted/50 rounded-full flex items-center justify-center mb-4">
            <PieChartIcon className="w-8 h-8 text-muted-foreground" />
          </div>
          <h2 className="text-lg font-medium text-foreground mb-2">
            Not enough data yet
          </h2>
          <p className="text-sm text-muted-foreground max-w-[250px]">
            Check back here once you've opened a few entries to see your
            patterns.
          </p>
        </div>
      </div>
    );
  }

  const worries = revealedEntries.filter((e) => e.type === "worry");
  const hopes = revealedEntries.filter((e) => e.type === "hope");

  const calcStats = (arr: any[]) => {
    if (arr.length === 0)
      return { total: 0, cameTrue: 0, percentage: 0, chartData: [] };
    const cameTrue = arr.filter((e) => e.outcome === "came_true").length;
    const partially = arr.filter((e) => e.outcome === "partially").length;
    const didnt = arr.filter((e) => e.outcome === "didnt_happen").length;
    return {
      total: arr.length,
      cameTrue,
      percentage: Math.round((cameTrue / arr.length) * 100),
      chartData: [
        { name: "Came True", value: cameTrue, fill: OUTCOME_COLORS.came_true },
        { name: "Partially", value: partially, fill: OUTCOME_COLORS.partially },
        {
          name: "Didn't Happen",
          value: didnt,
          fill: OUTCOME_COLORS.didnt_happen,
        },
      ].filter((d) => d.value > 0),
    };
  };

  const worryStats = calcStats(worries);
  const hopeStats = calcStats(hopes);

  const avgWorryGap =
    worries.length > 0
      ? worries.reduce(
          (acc, curr) =>
            acc + ((curr.predictedRating || 0) - (curr.actualRating || 0)),
          0,
        ) / worries.length
      : 0;

  const categoryData = Object.entries(
    revealedEntries.reduce((acc: any, curr) => {
      acc[curr.category] = (acc[curr.category] || 0) + 1;
      return acc;
    }, {}),
  ).map(([name, count]) => ({ name, count }));

  return (
    <div className="flex-1 flex flex-col pt-8 px-6 pb-8 overflow-y-auto">
      <header className="mb-8 relative flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-serif font-medium text-foreground">
            Insights
          </h1>
          <p className="text-muted-foreground mt-1 text-sm">
            Patterns in your predictions.
          </p>
        </div>
        {streak.count > 0 && (
          <div className="absolute right-0 flex flex-col items-center justify-center bg-orange-500/10 text-orange-400 px-3 py-2 rounded-xl">
            <div className="flex items-center gap-1 font-bold text-lg">
              <Flame className="w-5 h-5 fill-current" /> {streak.count}
            </div>
            <span className="text-[10px] font-medium uppercase tracking-wider">
              Streak
            </span>
          </div>
        )}
      </header>

      <div className="space-y-8">
        {worryStats.total > 0 && (
          <section className="bg-card border border-border/50 rounded-2xl p-5">
            <h3 className="font-medium text-foreground mb-4">
              Worries Accuracy
            </h3>
            <div className="flex items-center gap-6">
              <div className="w-24 h-24 shrink-0">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={worryStats.chartData}
                      innerRadius={25}
                      outerRadius={40}
                      paddingAngle={2}
                      dataKey="value"
                      stroke="none"
                    >
                      {worryStats.chartData.map((entry, index) => (
                        <Cell key={index} fill={entry.fill} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div>
                <p className="text-2xl font-serif text-foreground">
                  {worryStats.percentage}%
                </p>
                <p className="text-sm text-muted-foreground">
                  Of your {worryStats.total} worries came true completely.
                </p>
              </div>
            </div>
          </section>
        )}

        {hopeStats.total > 0 && (
          <section className="bg-card border border-border/50 rounded-2xl p-5">
            <h3 className="font-medium text-foreground mb-4">Hopes Accuracy</h3>
            <div className="flex items-center gap-6">
              <div className="w-24 h-24 shrink-0">
                <ResponsiveContainer width="100%" height="100%">
                  <PieChart>
                    <Pie
                      data={hopeStats.chartData}
                      innerRadius={25}
                      outerRadius={40}
                      paddingAngle={2}
                      dataKey="value"
                      stroke="none"
                    >
                      {hopeStats.chartData.map((entry, index) => (
                        <Cell key={index} fill={entry.fill} />
                      ))}
                    </Pie>
                  </PieChart>
                </ResponsiveContainer>
              </div>
              <div>
                <p className="text-2xl font-serif text-foreground">
                  {hopeStats.percentage}%
                </p>
                <p className="text-sm text-muted-foreground">
                  Of your {hopeStats.total} hopes came true completely.
                </p>
              </div>
            </div>
          </section>
        )}

        {worries.length > 0 && (
          <section className="bg-primary/8 border border-primary/20 rounded-2xl p-5 text-center">
            <h3 className="text-sm font-medium text-primary mb-2 uppercase tracking-wider">
              Reality Check
            </h3>
            <p className="text-lg font-serif text-foreground">
              {avgWorryGap > 1
                ? `On average, things turned out ${avgWorryGap.toFixed(1)} points better than you feared.`
                : avgWorryGap < -1
                  ? "Things have been slightly harder than anticipated."
                  : "Your worry predictions are remarkably accurate."}
            </p>
          </section>
        )}

        {categoryData.length > 0 && (
          <section className="bg-card border border-border/50 rounded-2xl p-5">
            <h3 className="font-medium text-foreground mb-4">By Category</h3>
            <div className="h-40">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart
                  data={categoryData}
                  layout="vertical"
                  margin={{ left: 0, right: 16 }}
                >
                  <XAxis type="number" hide />
                  <YAxis
                    type="category"
                    dataKey="name"
                    tick={{ fill: "hsl(210 18% 55%)", fontSize: 11 }}
                    width={90}
                  />
                  <Tooltip
                    contentStyle={{
                      background: "hsl(220 38% 13%)",
                      border: "1px solid hsl(220 28% 22%)",
                      borderRadius: "8px",
                      color: "hsl(210 30% 90%)",
                    }}
                  />
                  <Bar
                    dataKey="count"
                    fill="hsl(162 30% 52%)"
                    radius={[0, 4, 4, 0]}
                  />
                </BarChart>
              </ResponsiveContainer>
            </div>
          </section>
        )}

        <section>
          <h3 className="font-medium text-foreground mb-4">Recent Reveals</h3>
          <div className="flex space-x-3 overflow-x-auto pb-4 snap-x">
            {revealedEntries
              .sort(
                (a, b) =>
                  new Date(b.revealedDate!).getTime() -
                  new Date(a.revealedDate!).getTime(),
              )
              .slice(0, 10)
              .map((entry) => (
                <div
                  key={entry.id}
                  className="flex-shrink-0 snap-center w-8 h-8 rounded-full border-2 border-background shadow-sm"
                  style={{
                    backgroundColor:
                      OUTCOME_COLORS[
                        entry.outcome as keyof typeof OUTCOME_COLORS
                      ],
                  }}
                  title={entry.text}
                />
              ))}
          </div>
        </section>
      </div>
    </div>
  );
}
