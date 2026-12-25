import type { Relation, SupplyEdge } from "./types";

const customerFirst = new Set<Relation>([
  "procures-from-fabless", "procures-from-foundry", "offers-platform", "runs-workloads-on"
]);

export function consumerNodeId(edge: SupplyEdge): string {
  return customerFirst.has(edge.relation) ? edge.source : edge.target;
}

export function supplierNodeId(edge: SupplyEdge): string {
  return customerFirst.has(edge.relation) ? edge.target : edge.source;
}
