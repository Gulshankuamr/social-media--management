import { useState } from "react";
import { PLATFORMS } from "@/constants";
import {
  Chips,
  DataTable,
  PageHeader,
  SearchInput,
  State,
  StatusBadge,
} from "@/shared/ui";
import { formatDate } from "@/utils/formatDate";
import { useLogs } from "../queries/logQueries";
const columns = [
  { key: "post", title: "Post" },
  { key: "platform", title: "Platform", render: (l) => PLATFORMS[l.platform] },
  {
    key: "status",
    title: "Status",
    render: (l) => <StatusBadge status={l.status} />,
  },
  { key: "message", title: "Details" },
  { key: "at", title: "Time", render: (l) => formatDate(l.at) },
];
export default function LogList() {
  const query = useLogs();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("all");
  const rows = (query.data ?? []).filter(
    (l) =>
      (filter === "all" || l.status === filter) &&
      l.post.toLowerCase().includes(search.toLowerCase()),
  );
  return (
    <>
      <PageHeader title="Logs" subtitle="Publishing history" />
      <div className="mb-4 flex flex-wrap gap-3">
        <SearchInput value={search} onChange={setSearch} />
        <Chips
          options={["all", "published", "failed"]}
          value={filter}
          onChange={setFilter}
        />
      </div>
      <State query={query} empty="No publishing attempts yet.">
        <DataTable columns={columns} data={rows} />
      </State>
    </>
  );
}
