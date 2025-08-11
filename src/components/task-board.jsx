import { useEffect, useMemo, useState } from "react";
import { collection, onSnapshot, query, updateDoc, doc } from "firebase/firestore";
import { db } from "../firebase";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { CheckCircle2, Trash2, Edit3 } from "lucide-react";
import { toast } from "sonner";

function normalizeDateOnly(d) {
  const date = d?.toDate ? d.toDate() : new Date(d);
  date.setHours(0, 0, 0, 0);
  return date;
}

function TaskBoard({ searchTerm = "", statusFilter = "all", deadlineFilter = "all" }) {
  const [tasks, setTasks] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const collectionRef = collection(db, "tasks");
    const q = query(collectionRef);
    const unsubscribe = onSnapshot(q, (querySnapshot) => {
      const data = [];
      querySnapshot.forEach((docSnap) => {
        data.push({ ...docSnap.data(), id: docSnap.id });
      });
      setTasks(data);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  const today = useMemo(() => {
    const t = new Date();
    t.setHours(0, 0, 0, 0);
    return t;
  }, []);

  const applyFilters = (list) => {
    return list.filter((t) => {
      const name = (t.taskName || "").toLowerCase();
      const desc = (t.description || "").toLowerCase();
      const searchOk = !searchTerm || name.includes(searchTerm.toLowerCase()) || desc.includes(searchTerm.toLowerCase());

      const statusOk =
        statusFilter === "all" || (statusFilter === "pending" && t.status !== "completed") || (statusFilter === "completed" && t.status === "completed");

      const deadlineDate = normalizeDateOnly(t.deadline);
      const isToday = deadlineDate.getTime() === today.getTime();
      const isFuture = deadlineDate.getTime() > today.getTime();
      const isPast = deadlineDate.getTime() < today.getTime();

      let deadlineOk = true;
      if (deadlineFilter === "today") deadlineOk = isToday;
      else if (deadlineFilter === "upcoming") deadlineOk = isFuture;
      else if (deadlineFilter === "overdue") deadlineOk = isPast && t.status !== "completed";

      return searchOk && statusOk && deadlineOk;
    });
  };

  const pending = applyFilters(tasks.filter((t) => t.status !== "completed"));
  const completed = applyFilters(tasks.filter((t) => t.status === "completed"));

  const markComplete = async (task) => {
    if (task.status === "completed") return;
    try {
      await updateDoc(doc(db, "tasks", task.id), { status: "completed" });
      toast("Task completed", { description: task.taskName });
    } catch (e) {
      toast("Error", { description: e?.message });
    }
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="flex items-center gap-2">
          <div className="w-6 h-6 border-2 border-indigo-500/30 border-t-indigo-500 rounded-full animate-spin"></div>
          <span>Loading board...</span>
        </div>
      </div>
    );
  }

  const Column = ({ title, items, action }) => (
    <div className="space-y-3">
      <h3 className="text-sm font-semibold text-muted-foreground">{title}</h3>
      <div className="grid gap-3">
        {items.length === 0 ? (
          <Card className="border bg-card">
            <CardContent className="py-6 text-center text-muted-foreground text-sm">No tasks</CardContent>
          </Card>
        ) : (
          items.map((t) => {
            const d = t.deadline?.toDate ? t.deadline.toDate() : new Date(t.deadline);
            return (
              <Card key={t.id} className="border bg-card">
                <CardHeader className="pb-2">
                  <CardTitle className="text-base font-semibold">{t.taskName}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-3">
                  <p className="text-sm text-muted-foreground">{t.description}</p>
                  <div className="flex items-center justify-between text-xs text-muted-foreground">
                    <span>Due: {d.toLocaleDateString()}</span>
                    <div className="flex items-center gap-1">
                      {action && (
                        <Button variant="ghost" size="sm" className="text-green-600 hover:text-green-700 hover:bg-green-50" onClick={() => action(t)}>
                          <CheckCircle2 className="w-4 h-4" />
                        </Button>
                      )}
                    </div>
                  </div>
                </CardContent>
              </Card>
            );
          })
        )}
      </div>
    </div>
  );

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <Column title="Pending" items={pending} action={markComplete} />
      <Column title="Completed" items={completed} />
    </div>
  );
}

export default TaskBoard;


