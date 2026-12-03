"use server";

import { currentUser } from "@clerk/nextjs/server";
import { createClient } from "next-sanity";
import { apiVersion, dataset, projectId } from "@/sanity/env";

export type AddressActionState = {
  status: "idle" | "success" | "error";
  message: string;
  address?: {
    _id: string;
    _type: "address";
    name: string;
    email: string;
    address: string;
    city: string;
    subdistrict: string;
    zip: string;
    default: boolean;
  };
};

export async function createAddress(
  _previousState: AddressActionState,
  formData: FormData,
): Promise<AddressActionState> {
  const user = await currentUser();
  const email = user?.primaryEmailAddress?.emailAddress;
  if (!user || !email) {
    return { status: "error", message: "Please sign in with an email address to add a delivery address." };
  }

  const name = formData.get("name");
  const address = formData.get("address");
  const city = formData.get("city");
  const subdistrict = formData.get("subdistrict");
  const zip = formData.get("zip");
  if ([name, address, city, subdistrict, zip].some((value) => typeof value !== "string")) {
    return { status: "error", message: "Please complete all address fields." };
  }

  const values = [name, address, city, subdistrict, zip].map((value) => (value as string).trim());
  const [cleanName, cleanAddress, cleanCity, cleanSubdistrict, cleanZip] = values;
  if (!cleanName || cleanName.length > 50 || cleanAddress.length < 5 || cleanAddress.length > 100 || !cleanCity || cleanCity.length > 50 || !cleanSubdistrict || !/^\d{5}(-\d{4})?$/.test(cleanZip)) {
    return { status: "error", message: "Please check the address details. The postal code must contain 5 digits." };
  }

  const token = process.env.SANITY_API_WRITE_TOKEN;
  if (!token) {
    return { status: "error", message: "Address saving is not configured. Add SANITY_API_WRITE_TOKEN to the server environment." };
  }

  try {
    const writeClient = createClient({ projectId, dataset, apiVersion, useCdn: false, token });
    const created = await writeClient.create({
      _type: "address",
      name: cleanName,
      email,
      address: cleanAddress,
      city: cleanCity,
      subdistrict: cleanSubdistrict,
      zip: cleanZip,
      default: formData.get("default") === "on",
      createdAt: new Date().toISOString(),
    });

    return {
      status: "success",
      message: "Address added successfully.",
      address: {
        _id: created._id,
        _type: "address",
        name: cleanName,
        email,
        address: cleanAddress,
        city: cleanCity,
        subdistrict: cleanSubdistrict,
        zip: cleanZip,
        default: formData.get("default") === "on",
      },
    };
  } catch {
    return { status: "error", message: "Could not save the address. Please try again shortly." };
  }
}
