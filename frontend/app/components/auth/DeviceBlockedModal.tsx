"use client";

import { useState, type FormEvent } from "react";
import { ShieldAlert, Mail } from "lucide-react";
import { Modal, Button } from "~/components/ui";
import { api, ApiError } from "~/lib/api";
import { useToast } from "~/lib/toast";
import { getDeviceIdentity } from "~/lib/device";

interface DeviceBlockedModalProps {
  isOpen: boolean;
  onClose: () => void;
  supportEmail: string;
  canSubmitTransferRequest: boolean;
  transferTicket: string;
}

export function DeviceBlockedModal({
  isOpen,
  onClose,
  supportEmail,
  canSubmitTransferRequest,
  transferTicket,
}: DeviceBlockedModalProps) {
  const toast = useToast();
  const [reason, setReason] = useState("");
  const [submitted, setSubmitted] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setIsLoading(true);

    try {
      const { deviceUuid, fingerprintHash } = await getDeviceIdentity();
      await api.submitDeviceTransferRequest({
        transferTicket,
        reason,
        deviceUuid,
        fingerprintHash,
      });
      setSubmitted(true);
      toast.success("Request submitted. Our team will review it shortly.");
    } catch (err) {
      toast.error(err instanceof ApiError ? err.message : "Couldn't submit request. Try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="sm">
      <div className="text-center mb-6">
        <div className="mx-auto mb-4 flex h-12 w-12 items-center justify-center rounded-full bg-amber-500/10">
          <ShieldAlert className="h-6 w-6 text-amber-500" />
        </div>
        <h2 className="text-lg font-bold text-foreground mb-1">Different device detected</h2>
        <p className="text-sm text-muted">
          This account is already linked to another device. For your security, AlgoUniversity
          accounts can only be used on one registered device at a time.
        </p>
      </div>

      <a
        href={`mailto:${supportEmail}`}
        className="mb-5 flex items-center gap-2 justify-center rounded-xl bg-surface-2 border border-border px-4 py-3 text-sm text-foreground hover:bg-surface-3 transition-colors"
      >
        <Mail className="h-4 w-4 text-muted" />
        {supportEmail}
      </a>

      {submitted ? (
        <p className="text-center text-sm text-muted">
          Your request has been submitted and is pending review. You'll be able to sign in from
          this device once it's approved.
        </p>
      ) : canSubmitTransferRequest ? (
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-foreground mb-1.5">
              Why do you need to switch devices?
            </label>
            <textarea
              className="w-full px-4 py-3 rounded-xl bg-surface-2 border border-border text-foreground placeholder:text-muted focus:outline-none focus:ring-2 focus:ring-primary/50 focus:border-primary transition-all duration-200 resize-none"
              rows={3}
              placeholder="e.g. New laptop, old device was lost or damaged..."
              value={reason}
              onChange={(e) => setReason(e.target.value)}
              required
              minLength={5}
            />
          </div>
          <Button type="submit" className="w-full" loading={isLoading}>
            Submit transfer request
          </Button>
        </form>
      ) : (
        <p className="text-center text-sm text-muted">
          You already have a transfer request pending review. We'll email you once it's been
          processed.
        </p>
      )}
    </Modal>
  );
}
