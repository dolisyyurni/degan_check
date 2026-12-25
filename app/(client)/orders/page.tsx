import Container from "@/components/Container";
import OrdersComponent from "@/components/OrdersComponent";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { ScrollArea, ScrollBar } from "@/components/ui/scroll-area";
import { Table, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { getMyOrders } from "@/sanity/queries";
import { auth } from "@clerk/nextjs/server";
import { FileX } from "lucide-react";
import Link from "next/link";
import { redirect } from "next/navigation";
import React from "react";

const OrdersPage = async () => {
  const { userId } = await auth();
  if (!userId) {
    return redirect("/");
  }

  const orders = await getMyOrders(userId);

  return (
    <div className="min-h-[60vh] bg-shop_cream py-8 md:py-12">
      <Container>
        {orders?.length ? (
          <Card className="w-full rounded-3xl border border-shop_border bg-white shadow-xs">
            <CardHeader className="border-b border-shop_border pb-5">
              <p className="text-sm font-bold uppercase tracking-wider text-shop_light_green">
                Order History
              </p>
              <CardTitle className="text-2xl font-extrabold text-shop_dark_green">
                Your Orders
              </CardTitle>
              <p className="text-base text-lightColor">
                Tap any order row below to view full details.
              </p>
            </CardHeader>

            <CardContent className="pt-4">
              <ScrollArea>
                <Table>
                  <TableHeader>
                    <TableRow className="text-sm font-bold text-shop_dark_green">
                      <TableHead className="w-[120px] md:w-auto">
                        Order No.
                      </TableHead>
                      <TableHead className="hidden md:table-cell">
                        Date
                      </TableHead>
                      <TableHead>Customer</TableHead>
                      <TableHead className="hidden sm:table-cell">
                        Email
                      </TableHead>
                      <TableHead>Total</TableHead>
                      <TableHead>Status</TableHead>
                      <TableHead className="hidden sm:table-cell">
                        Invoice
                      </TableHead>
                      <TableHead className="text-center">Action</TableHead>
                    </TableRow>
                  </TableHeader>

                  <OrdersComponent orders={orders} />
                </Table>

                <ScrollBar orientation="horizontal" />
              </ScrollArea>
            </CardContent>
          </Card>
        ) : (
          <div className="mx-auto flex max-w-lg flex-col items-center justify-center space-y-5 rounded-3xl border border-shop_border bg-white px-6 py-14 text-center shadow-xs">
            <span className="inline-flex h-16 w-16 items-center justify-center rounded-2xl bg-shop_mint text-shop_dark_green">
              <FileX className="h-8 w-8" />
            </span>

            <h2 className="text-2xl font-extrabold text-darkColor">
              No orders yet
            </h2>

            <p className="max-w-md text-base text-lightColor">
              It looks like you haven&apos;t placed any orders yet. Start
              shopping to see your orders here.
            </p>

            <Button asChild size="lg">
              <Link href="/shop">Browse Products</Link>
            </Button>
          </div>
        )}
      </Container>
    </div>
  );
};

export default OrdersPage;