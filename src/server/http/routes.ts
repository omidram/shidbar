import type { RouteDefinition } from "@/server/http/router";
import { ok } from "@/server/http/envelope";
import {
  accountFromRequest,
  assignShidbarLoads,
  createShidbarDepot,
  createShidbarInquiry,
  createShidbarLoad,
  createShidbarSaving,
  createShidbarSupplier,
  currentShidbar,
  departShidbarLoads,
  getShidbarLoad,
  getShidbarStatement,
  importShidbarWorkbook,
  issueShidbarInvoice,
  issueShidbarStatement,
  listShidbarDepots,
  listShidbarInquiries,
  listShidbarLoads,
  listShidbarSavings,
  listShidbarStatements,
  listShidbarSuppliers,
  loginShidbar,
  logoutShidbar,
  payShidbarStatement,
  readShidbarBijak,
  readShidbarReceipt,
  receiveShidbarLoads,
  saveShidbarCost,
  sessionCookie,
  shidbarReports,
  shidbarWorkbook,
  updateShidbarAccount,
  updateShidbarDepot,
  updateShidbarSupplier,
  uploadShidbarReceipt,
} from "@/server/domains/shidbar/shidbar-service";

export const routes: RouteDefinition[] = [
{
    method: "POST",
    path: "/shidbar/login",
    auth: false,
    async handler({ body }) {
      const input = body as { username?: string; password?: string };
      const result = await loginShidbar(input.username ?? "", input.password ?? "");
      const response = Response.json(ok(result.account));
      response.headers.append("Set-Cookie", sessionCookie(result.token));
      return response;
    },
  },
  {
    method: "POST",
    path: "/shidbar/logout",
    auth: false,
    async handler({ req }) {
      await logoutShidbar(req);
      const response = Response.json(ok({ loggedOut: true }));
      response.headers.append("Set-Cookie", sessionCookie("", true));
      return response;
    },
  },
  {
    method: "GET",
    path: "/shidbar/me",
    auth: false,
    async handler({ req }) {
      return currentShidbar(req);
    },
  },
  {
    method: "PATCH",
    path: "/shidbar/me",
    auth: false,
    async handler({ req, body }) {
      const account = await accountFromRequest(req);
      return updateShidbarAccount(account, (body ?? {}) as { displayName?: string; companyName?: string; phone?: string; email?: string; address?: string; contractType?: string });
    },
  },
  {
    method: "GET",
    path: "/shidbar/suppliers",
    auth: false,
    async handler({ req }) {
      return listShidbarSuppliers(await accountFromRequest(req));
    },
  },
  {
    method: "POST",
    path: "/shidbar/suppliers",
    auth: false,
    async handler({ req, body }) {
      return createShidbarSupplier(await accountFromRequest(req), body as { username: string; password: string; displayName: string; companyName: string; phone?: string; contractType: string });
    },
  },
  {
    method: "PATCH",
    path: "/shidbar/suppliers/:id",
    auth: false,
    async handler({ req, params, body }) {
      return updateShidbarSupplier(await accountFromRequest(req), params.id, (body ?? {}) as { displayName?: string; companyName?: string; phone?: string; contractType?: string; status?: string; password?: string });
    },
  },
  {
    method: "GET",
    path: "/shidbar/depots",
    auth: false,
    async handler({ req }) {
      return listShidbarDepots(await accountFromRequest(req));
    },
  },
  {
    method: "POST",
    path: "/shidbar/depots",
    auth: false,
    async handler({ req, body }) {
      return createShidbarDepot(await accountFromRequest(req), (body ?? {}) as { name?: string; kind?: string; parentId?: string; city?: string; address?: string; phone?: string });
    },
  },
  {
    method: "PATCH",
    path: "/shidbar/depots/:id",
    auth: false,
    async handler({ req, params, body }) {
      return updateShidbarDepot(await accountFromRequest(req), params.id, (body ?? {}) as { status?: string; name?: string; city?: string; address?: string; phone?: string });
    },
  },
  {
    method: "GET",
    path: "/shidbar/loads",
    auth: false,
    async handler({ req, query }) {
      return listShidbarLoads(await accountFromRequest(req), query.get("view") ?? "all");
    },
  },
  {
    method: "POST",
    path: "/shidbar/loads",
    auth: false,
    async handler({ req, body }) {
      return createShidbarLoad(await accountFromRequest(req), body as Parameters<typeof createShidbarLoad>[1]);
    },
  },
  {
    method: "GET",
    path: "/shidbar/loads/export",
    auth: false,
    async handler({ req, query }) {
      return shidbarWorkbook(await accountFromRequest(req), query.get("template") === "1");
    },
  },
  {
    method: "POST",
    path: "/shidbar/loads/import",
    auth: false,
    async handler({ req, body }) {
      const input = body as { fileBase64?: string };
      return importShidbarWorkbook(await accountFromRequest(req), input.fileBase64 ?? "");
    },
  },
  {
    method: "POST",
    path: "/shidbar/loads/receive",
    auth: false,
    async handler({ req, body }) {
      const input = body as { ids?: string[]; distributorName?: string; warehouseName?: string; approvedAt?: string };
      return receiveShidbarLoads(await accountFromRequest(req), { ids: input.ids ?? [], distributorName: input.distributorName, warehouseName: input.warehouseName, approvedAt: input.approvedAt });
    },
  },
  {
    method: "POST",
    path: "/shidbar/loads/assign",
    auth: false,
    async handler({ req, body }) {
      return assignShidbarLoads(await accountFromRequest(req), body as Parameters<typeof assignShidbarLoads>[1]);
    },
  },
  {
    method: "POST",
    path: "/shidbar/loads/depart",
    auth: false,
    async handler({ req, body }) {
      const input = body as { ids?: string[] };
      return departShidbarLoads(await accountFromRequest(req), input.ids ?? []);
    },
  },
  {
    method: "GET",
    path: "/shidbar/loads/:id",
    auth: false,
    async handler({ req, params }) {
      return getShidbarLoad(await accountFromRequest(req), params.id);
    },
  },
  {
    method: "POST",
    path: "/shidbar/loads/:id/receipt",
    auth: false,
    async handler({ req, params, body }) {
      return uploadShidbarReceipt(await accountFromRequest(req), params.id, body as { fileName: string; fileBase64: string });
    },
  },
  {
    method: "GET",
    path: "/shidbar/loads/:id/bijak",
    auth: false,
    async handler({ req, params }) {
      const file = await readShidbarBijak(await accountFromRequest(req), params.id);
      return new Response(new Uint8Array(file.bytes), {
        headers: {
          "Content-Type": "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet",
          "Content-Disposition": `attachment; filename="${encodeURIComponent(file.name)}"`,
        },
      });
    },
  },
  {
    method: "POST",
    path: "/shidbar/loads/:id/cost",
    auth: false,
    async handler({ req, params, body }) {
      return saveShidbarCost(await accountFromRequest(req), params.id, body as { costTitle?: string; costAmount?: number; costNote?: string });
    },
  },
  {
    method: "GET",
    path: "/shidbar/loads/:id/file",
    auth: false,
    async handler({ req, params }) {
      const file = await readShidbarReceipt(await accountFromRequest(req), params.id);
      return new Response(new Uint8Array(file.bytes), {
        headers: {
          "Content-Type": "application/octet-stream",
          "Content-Disposition": `attachment; filename="${encodeURIComponent(file.name)}"`,
        },
      });
    },
  },
  {
    method: "POST",
    path: "/shidbar/loads/:id/invoice",
    auth: false,
    async handler({ req, params, body }) {
      const input = body as { amount?: number };
      return issueShidbarInvoice(await accountFromRequest(req), params.id, input.amount);
    },
  },
  {
    method: "GET",
    path: "/shidbar/reports",
    auth: false,
    async handler({ req, query }) {
      return shidbarReports(await accountFromRequest(req), query.get("period") ?? "month");
    },
  },
  {
    method: "GET",
    path: "/shidbar/statements",
    auth: false,
    async handler({ req }) {
      return listShidbarStatements(await accountFromRequest(req));
    },
  },
  {
    method: "POST",
    path: "/shidbar/statements",
    auth: false,
    async handler({ req, body }) {
      return issueShidbarStatement(await accountFromRequest(req), (body ?? {}) as { supplierId?: string; year?: number; month?: number; half?: number; note?: string });
    },
  },
  {
    method: "GET",
    path: "/shidbar/statements/:id",
    auth: false,
    async handler({ req, params }) {
      return getShidbarStatement(await accountFromRequest(req), params.id);
    },
  },
  {
    method: "POST",
    path: "/shidbar/statements/:id/pay",
    auth: false,
    async handler({ req, params, body }) {
      return payShidbarStatement(await accountFromRequest(req), params.id, (body ?? {}) as { paidAmount?: number; note?: string });
    },
  },
  {
    method: "GET",
    path: "/shidbar/savings",
    auth: false,
    async handler({ req }) {
      return listShidbarSavings(await accountFromRequest(req));
    },
  },
  {
    method: "POST",
    path: "/shidbar/savings",
    auth: false,
    async handler({ req, body }) {
      return createShidbarSaving(await accountFromRequest(req), (body ?? {}) as { supplierId?: string; periodLabel?: string; amount?: number; paidAmount?: number; note?: string });
    },
  },
  {
    method: "POST",
    path: "/shidbar/inquiries",
    auth: false,
    async handler({ body }) {
      return createShidbarInquiry((body ?? {}) as { name: string; phone: string; company?: string; email?: string; message: string });
    },
  },
  {
    method: "GET",
    path: "/shidbar/inquiries",
    auth: false,
    async handler({ req }) {
      return listShidbarInquiries(await accountFromRequest(req));
    },
  }
];
