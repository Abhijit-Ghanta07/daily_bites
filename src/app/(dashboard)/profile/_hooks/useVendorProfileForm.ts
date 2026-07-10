"use client";

import { useState } from "react";

import { VENDOR_PROFILE } from "@/lib/mock-data/vendor";
import { updateVendorProfile } from "../_query/updateVendorProfile";

export function useVendorProfileForm() {
  const [name, setName] = useState(VENDOR_PROFILE.name);
  const [phone, setPhone] = useState(VENDOR_PROFILE.phone);
  const [whatsappSameAsPhone, setWhatsappSameAsPhone] = useState(
    VENDOR_PROFILE.whatsappSameAsPhone
  );
  const [whatsappNumber, setWhatsappNumber] = useState(
    VENDOR_PROFILE.whatsappNumber
  );
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSaved, setIsSaved] = useState(false);

  async function save() {
    setIsSubmitting(true);
    await updateVendorProfile({
      name,
      phone,
      whatsappSameAsPhone,
      whatsappNumber: whatsappSameAsPhone ? phone : whatsappNumber,
    });
    setIsSubmitting(false);
    setIsSaved(true);
  }

  return {
    name,
    setName,
    phone,
    setPhone,
    whatsappSameAsPhone,
    setWhatsappSameAsPhone,
    whatsappNumber,
    setWhatsappNumber,
    isSubmitting,
    isSaved,
    save,
  };
}
