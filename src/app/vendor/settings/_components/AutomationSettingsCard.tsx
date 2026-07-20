"use client";

import {
  Accordion,
  AccordionItem,
  AccordionPanel,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { useVendorAutomationForm } from "../_hooks/useVendorAutomationForm";

export function AutomationSettingsCard() {
  const {
    overdueGraceDays,
    setOverdueGraceDays,
    autoMarkDeliveredEnabled,
    setAutoMarkDeliveredEnabled,
    autoMarkDeliveredMinutes,
    setAutoMarkDeliveredMinutes,
    isSubmitting,
    isSaved,
    error,
    save,
  } = useVendorAutomationForm();

  return (
    <Card>
      <CardContent>
        <Accordion>
          <AccordionItem value="smart-settings">
            <AccordionTrigger className="label-md text-on-surface">
              Smart Settings
            </AccordionTrigger>
            <AccordionPanel>
              <div className="flex flex-col gap-5">
                <div className="flex flex-col gap-1.5">
                  <Label htmlFor="overdue-grace-days">
                    Invoice Overdue Grace Period (days)
                  </Label>
                  <Input
                    id="overdue-grace-days"
                    type="number"
                    min={0}
                    value={overdueGraceDays}
                    onChange={(event) => setOverdueGraceDays(Number(event.target.value))}
                  />
                  <p className="body-sm text-on-surface-variant">
                    An unpaid invoice is marked Overdue this many days after its due date.
                    Set to 0 to mark it overdue immediately.
                  </p>
                </div>

                <div className="flex flex-col gap-3 border-t border-border pt-4">
                  <div className="flex items-center justify-between gap-3">
                    <Label htmlFor="auto-mark-delivered" className="body-md font-normal text-on-surface">
                      Auto-Mark Delivered
                    </Label>
                    <Switch
                      id="auto-mark-delivered"
                      checked={autoMarkDeliveredEnabled}
                      onCheckedChange={setAutoMarkDeliveredEnabled}
                    />
                  </div>
                  <p className="body-sm text-on-surface-variant">
                    Automatically mark a delivery as Delivered if it&apos;s still pending
                    this many minutes after its meal plan&apos;s scheduled time.
                  </p>
                  {autoMarkDeliveredEnabled && (
                    <div className="flex flex-col gap-1.5">
                      <Label htmlFor="auto-mark-minutes">Minutes after meal time</Label>
                      <Input
                        id="auto-mark-minutes"
                        type="number"
                        min={1}
                        value={autoMarkDeliveredMinutes}
                        onChange={(event) => setAutoMarkDeliveredMinutes(Number(event.target.value))}
                      />
                    </div>
                  )}
                </div>

                <Button className="h-11 w-full" loading={isSubmitting} onClick={save}>
                  Save
                </Button>

                {isSaved && <p className="body-sm text-success">Settings saved.</p>}
                {error && <p className="body-sm text-destructive">{error}</p>}
              </div>
            </AccordionPanel>
          </AccordionItem>
        </Accordion>
      </CardContent>
    </Card>
  );
}
