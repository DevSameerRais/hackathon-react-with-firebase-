import AddTask from "../components/add-task";
import TaskList from "../components/task-list";
import TaskBoard from "../components/task-board";
import Layout from "../components/layout/layout";
import { useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { List, LayoutGrid } from "lucide-react";

export default function TasksPage() {
  const [view, setView] = useState("board");
  const [searchTerm, setSearchTerm] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [deadlineFilter, setDeadlineFilter] = useState("all");
  return (
    <Layout>
      <div className="space-y-6">
        <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">Task Management</h1>
            <p className="text-white/70">Add and manage tasks</p>
          </div>
          <div className="flex items-center gap-2">
            <div className="hidden md:flex items-center gap-2">
              <Button variant={view === "board" ? "default" : "outline"} onClick={() => setView("board")}>
                <LayoutGrid className="w-4 h-4 mr-2" /> Board
              </Button>
              <Button variant={view === "list" ? "default" : "outline"} onClick={() => setView("list")}>
                <List className="w-4 h-4 mr-2" /> List
              </Button>
            </div>
            <AddTask />
          </div>
        </div>
        <div className="grid gap-3 md:grid-cols-3">
          <div className="md:col-span-1 flex items-center gap-2">
            <Input placeholder="Search tasks..." value={searchTerm} onChange={(e) => setSearchTerm(e.target.value)} />
          </div>
          <div className="md:col-span-1 flex items-center gap-2">
            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm"
            >
              <option value="all">All Status</option>
              <option value="pending">Pending</option>
              <option value="completed">Completed</option>
            </select>
          </div>
          <div className="md:col-span-1 flex items-center gap-2">
            <select
              value={deadlineFilter}
              onChange={(e) => setDeadlineFilter(e.target.value)}
              className="h-9 w-full rounded-md border border-input bg-transparent px-3 text-sm"
            >
              <option value="all">All Deadlines</option>
              <option value="today">Due Today</option>
              <option value="upcoming">Upcoming</option>
              <option value="overdue">Overdue</option>
            </select>
          </div>
        </div>

        {view === "board" ? (
          <TaskBoard searchTerm={searchTerm} statusFilter={statusFilter} deadlineFilter={deadlineFilter} />
        ) : (
          <TaskList />
        )}
      </div>
    </Layout>
  );
}


