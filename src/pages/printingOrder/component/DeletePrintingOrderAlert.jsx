import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { deletePrintingOrderApi } from "@/service/printingOrderService";
import { LoaderCircle, TriangleAlertIcon } from "lucide-react";
import React, { useState } from "react";
import { toast } from "react-toastify";

const DeletePrintingOrderAlert = ({ open, onClose, afterSubmit, data }) => {
  const [loading, setLoading] = useState(false);

  const handleDelete = () => {
    setLoading(true);
    deletePrintingOrderApi(data?.id)
      .then((res) => {
        toast.success("Printing order deleted successfully");
        afterSubmit();
      })
      .catch((err) => {
        toast.error(
          err?.response?.data?.message ||
            err?.response?.data?.error ||
            "Something went wrong"
        );
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <AlertDialog open={open} onOpenChange={onClose}>
      <AlertDialogContent>
        <AlertDialogHeader className="text-center">
          <div className="bg-destructive/10 mx-auto mb-2 flex size-12 items-center justify-center rounded-full">
            <TriangleAlertIcon className="text-destructive size-6" />
          </div>
          <AlertDialogTitle className="text-center">
            Are you sure you want to delete this printing order?
          </AlertDialogTitle>
          <AlertDialogDescription className="text-center">
            This action cannot be undone. This will permanently delete this
            printing order from the system.
          </AlertDialogDescription>
        </AlertDialogHeader>

        <AlertDialogFooter>
          <Button variant="outline" onClick={onClose} disabled={loading}>
            Cancel
          </Button>

          <Button
            className="flex items-center gap-2"
            disabled={loading}
            onClick={handleDelete}
          >
            {loading && <LoaderCircle className="animate-spin" />}
            Continue
          </Button>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
};

export default DeletePrintingOrderAlert;
