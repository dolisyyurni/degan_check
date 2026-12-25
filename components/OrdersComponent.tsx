"use client";

import { MY_ORDERS_QUERYResult } from "@/sanity.types";
import { TableBody, TableCell, TableRow } from "./ui/table";
import PriceFormatter from "./PriceFormatter";
import { format } from "date-fns";
import { Eye, X } from "lucide-react";
import { useState } from "react";
import OrderDetailDialog from "./OrderDetailDialog";
import toast from "react-hot-toast";

const OrdersComponent = ({ orders }: { orders: MY_ORDERS_QUERYResult }) => {
  const [selectedOrder, setSelectedOrder] = useState<
    MY_ORDERS_QUERYResult[number] | null
  >(null);

  const handleDelete = () => {
    toast.error("Only admin can remove orders");
  };

  return (
    <>
      <TableBody>
        {orders.map((order) => (
          <TableRow
            key={order?.orderNumber}
            className="h-14 cursor-pointer text-base hover:bg-shop_mint/40"
            onClick={() => setSelectedOrder(order)}
          >
            <TableCell className="font-bold text-shop_dark_green">
              {order.orderNumber?.slice(-10) ?? "N/A"}
            </TableCell>
            <TableCell className="hidden md:table-cell text-lightColor">
              {order?.orderDate &&
                format(new Date(order.orderDate), "dd/MM/yyyy")}
            </TableCell>
            <TableCell className="font-medium text-darkColor">
              {order.customerName}
            </TableCell>
            <TableCell className="hidden sm:table-cell text-lightColor">
              {order.email}
            </TableCell>
            <TableCell>
              <PriceFormatter
                amount={order?.totalPrice}
                className="text-base font-bold text-shop_dark_green"
              />
            </TableCell>
            <TableCell>
              {order?.status && (
                <span
                  className={`inline-flex rounded-full px-3 py-1 text-xs font-bold ${
                    order.status === "paid"
                      ? "bg-shop_mint text-shop_dark_green"
                      : "bg-amber-100 text-amber-800"
                  }`}
                >
                  {order.status.charAt(0).toUpperCase() + order.status.slice(1)}
                </span>
              )}
            </TableCell>
            <TableCell className="hidden sm:table-cell">
              <p className="line-clamp-1 font-medium text-lightColor">
                {order?.invoice?.number || "—"}
              </p>
            </TableCell>
            <TableCell
              onClick={(event) => {
                event.stopPropagation();
              }}
              className="text-center"
            >
              <div className="inline-flex items-center gap-2">
                <button
                  type="button"
                  onClick={() => setSelectedOrder(order)}
                  className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-shop_border bg-white px-3 text-sm font-semibold text-shop_dark_green hover:border-shop_light_green hover:bg-shop_mint"
                >
                  <Eye className="h-4 w-4" />
                  <span>Details</span>
                </button>
                <button
                  type="button"
                  aria-label="Remove order"
                  onClick={handleDelete}
                  className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-shop_border text-lightColor hover:border-red-200 hover:bg-red-50 hover:text-red-700"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </TableCell>
          </TableRow>
        ))}
      </TableBody>
      <OrderDetailDialog
        order={selectedOrder}
        isOpen={!!selectedOrder}
        onClose={() => setSelectedOrder(null)}
      />
    </>
  );
};

export default OrdersComponent;