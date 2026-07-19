"use client";

import { useState } from "react";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { ApiError } from "@/services/interceptor";
import type { Delivery } from "@/types/delivery";
import { useUpdateDeliveryNoteMutation } from "../_query/delivery-details-query";

const REJECTABLE_STATUSES = ["CANCELLED", "REJECTED"];

type DeliveryNotesCardProps = {
  delivery: Delivery;
};

export function DeliveryNotesCard({ delivery }: DeliveryNotesCardProps) {
  const [notes, setNotes] = useState(delivery.notes ?? "");
  const [rejectionNote, setRejectionNote] = useState(delivery.rejectionNote ?? "");
  const updateNoteMutation = useUpdateDeliveryNoteMutation();

  const showRejectionNote = REJECTABLE_STATUSES.includes(delivery.status);

  async function saveNotes() {
    await updateNoteMutation.mutateAsync({
      id: delivery.id,
      input: { status: delivery.status, notes: notes.trim() || undefined },
    });
  }

  async function saveRejectionNote() {
    await updateNoteMutation.mutateAsync({
      id: delivery.id,
      input: { status: delivery.status, rejectionNote: rejectionNote.trim() || undefined },
    });
  }

  const error =
    updateNoteMutation.error instanceof ApiError
      ? updateNoteMutation.error.message
      : updateNoteMutation.error
        ? "Failed to save note."
        : null;

  return (
    <Card>
      <CardHeader>
        <CardTitle>Notes</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="delivery-note">General Note</Label>
          <Textarea
            id="delivery-note"
            placeholder="A note or reminder about this delivery…"
            value={notes}
            onChange={(event) => setNotes(event.target.value)}
          />
          <Button
            size="sm"
            variant="outline"
            className="self-end"
            loading={updateNoteMutation.isPending}
            onClick={saveNotes}
          >
            Save Note
          </Button>
        </div>

        {showRejectionNote && (
          <div className="flex flex-col gap-1.5 border-t border-border pt-4">
            <Label htmlFor="delivery-rejection-note">Rejection Reason</Label>
            <Textarea
              id="delivery-rejection-note"
              placeholder="Why was this delivery rejected or cancelled?"
              value={rejectionNote}
              onChange={(event) => setRejectionNote(event.target.value)}
            />
            <Button
              size="sm"
              variant="outline"
              className="self-end"
              loading={updateNoteMutation.isPending}
              onClick={saveRejectionNote}
            >
              Save Reason
            </Button>
          </div>
        )}

        {error && <p className="body-sm text-destructive">{error}</p>}
      </CardContent>
    </Card>
  );
}
