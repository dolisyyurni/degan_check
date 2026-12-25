import { MY_ORDERS_QUERYResult } from "@/sanity.types";
import React from "react";
import { Dialog, DialogContent, DialogHeader, DialogTitle } from "./ui/dialog";
import { Button } from "./ui/button";
import Link from "next/link";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "./ui/table";
import Image from "next/image";
import { urlFor } from "@/sanity/lib/image";
import PriceFormatter from "./PriceFormatter";

interface OrderDetailsDialogProps {
  order: MY_ORDERS_QUERYResult[number] | null;
  isOpen: boolean;
  onClose: () => void;
}

const OrderDetailDialog: React.FC<OrderDetailsDialogProps> = ({
  order,
  isOpen,
  onClose,
}) => {
  if (!order) return null;
  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent className="!max-w-3xl max-h-[90vh] overflow-y-auto rounded-2xl border-shop_border bg-white p-6">
        <DialogHeader>
          <DialogTitle className="text-2xl font-extrabold text-shop_dark_green">
            Order Details — {order?.orderNumber}
          </DialogTitle>
        </DialogHeader>
        <div className="mt-2 grid gap-2 rounded-2xl border border-shop_border bg-shop_cream p-5 text-base sm:grid-cols-2">
          <p>
            <strong className="text-darkColor">Customer:</strong>{" "}
            <span className="text-lightColor">{order.customerName}</span>
          </p>
          <p>
            <strong className="text-darkColor">Email:</strong>{" "}
            <span className="text-lightColor">{order.email}</span>
          </p>
          <p>
            <strong className="text-darkColor">Date:</strong>{" "}
            <span className="text-lightColor">
              {order.orderDate &&
                new Date(order.orderDate).toLocaleDateString("id-ID")}
            </span>
          </p>
          <p>
            <strong className="text-darkColor">Status:</strong>{" "}
            <span className="inline-flex rounded-full bg-shop_mint px-2.5 py-0.5 text-sm font-bold capitalize text-shop_dark_green">
              {order.status}
            </span>
          </p>
          {order?.invoice?.number && (
            <p className="sm:col-span-2">
              <strong className="text-darkColor">Invoice Number:</strong>{" "}
              <span className="text-lightColor">{order.invoice.number}</span>
            </p>
          )}
          {order?.invoice?.hosted_invoice_url && (
            <div className="sm:col-span-2 pt-2">
              <Button asChild variant="outline">
                <Link href={order.invoice.hosted_invoice_url} target="_blank">
                  Download Invoice
                </Link>
              </Button>
            </div>
          )}
        </div>
        <div className="mt-4 overflow-hidden rounded-2xl border border-shop_border">
          <Table>
            <TableHeader className="bg-shop_cream">
              <TableRow className="text-sm font-bold text-shop_dark_green">
                <TableHead>Product</TableHead>
                <TableHead className="text-center">Qty</TableHead>
                <TableHead className="text-right">Price</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {order.products?.map((product, index) => (
                <TableRow key={index} className="text-base">
                  <TableCell className="flex items-center gap-3 font-medium text-darkColor">
                    {product?.product?.images?.[0] && (
                      <Image
                        src={urlFor(product.product.images[0]).url()}
                        alt={product?.product?.name || "Product image"}
                        width={56}
                        height={56}
                        className="h-14 w-14 rounded-lg border border-shop_border object-cover"
                      />
                    )}
                    <span>{product?.product?.name}</span>
                  </TableCell>
                  <TableCell className="text-center font-semibold">
                    {product?.quantity}
                  </TableCell>
                  <TableCell className="text-right">
                    <PriceFormatter
                      amount={product?.product?.price}
                      className="text-base font-bold text-shop_dark_green"
                    />
                  </TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </div>
        <div className="mt-4 flex justify-end">
          <div className="w-full max-w-xs space-y-2 rounded-2xl border border-shop_border bg-shop_cream p-4 text-base">
            {order?.amountDiscount !== 0 && (
              <>
                <div className="flex items-center justify-between">
                  <strong className="text-darkColor">Discount</strong>
                  <PriceFormatter
                    amount={order?.amountDiscount}
                    className="font-bold text-shop_orange"
                  />
                </div>
                <div className="flex items-center justify-between">
                  <strong className="text-darkColor">Subtotal</strong>
                  <PriceFormatter
                    amount={
                      (order?.totalPrice as number) +
                      (order?.amountDiscount as number)
                    }
                    className="font-bold text-darkColor"
                  />
                </div>
              </>
            )}
            <div className="flex items-center justify-between border-t border-shop_border pt-2 text-lg">
              <strong className="text-darkColor">Total</strong>
              <PriceFormatter
                amount={order?.totalPrice}
                className="text-lg font-extrabold text-shop_dark_green"
              />
            </div>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};

export default OrderDetailDialog;