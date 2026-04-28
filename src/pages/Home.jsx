import PerformanceCard from '../components/PerformanceCard.jsx';
import StatsCard from '../components/StatsCard.jsx';
import ChartCard from '../components/ChartCard.jsx';
import TaskList from '../components/TaskList.jsx';
import Table from '../components/Table.jsx';
import Locations from '../components/Locations.jsx';
import {
  stats,
  shipmentsData,
  dailySalesData,
  completedTasksData,
  tasks,
  team,
  locations,
} from '../data/dashboard.js';

export default function Home() {
  return (
    <div className="space-y-6">
      <PerformanceCard />

      <div className="grid gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((s) => (
          <StatsCard key={s.title} {...s} />
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-3">
        <ChartCard
          title="Total Shipments"
          metric="763,215"
          icon="truck"
          data={shipmentsData}
          type="line"
          accent="green"
        />
        <ChartCard
          title="Daily Sales"
          metric="3,500€"
          icon="truck"
          data={dailySalesData}
          type="bar"
          accent="blue"
        />
        <ChartCard
          title="Completed Tasks"
          metric="12,100K"
          icon="send"
          data={completedTasksData}
          type="line"
          accent="pink"
        />
      </div>

      <div className="grid gap-6 lg:grid-cols-2">
        <TaskList tasks={tasks} />
        <Table title="Management table" rows={team} />
      </div>

      <Locations rows={locations} />

      <footer className="flex flex-wrap items-center justify-between text-xs text-gray-500 pt-2">
        <div className="flex items-center gap-6">
          <span className="hover:text-gray-300 cursor-pointer">CREATIVE TIM</span>
          <span className="hover:text-gray-300 cursor-pointer">ABOUT US</span>
          <span className="hover:text-gray-300 cursor-pointer">BLOG</span>
        </div>
        <div>
          © 2026, made with ♥ by{' '}
          <span className="text-brand-purple">Creative Tim</span> for a better web.
        </div>
      </footer>
    </div>
  );
}
