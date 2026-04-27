import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { Check, LoaderCircle } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { createSessionApi, updateSessionApi } from "@/service/masterService";
import { toast } from "react-toastify";
import { normalizeBackendErrors } from "@/lib/utils";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import FormFeedback from "@/components/custom/FormFeedback";
import { Checkbox } from "@/components/ui/checkbox";

const AddSessionDialog = ({ open, onClose, afterSubmit, data }) => {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    start_year: "",
    end_year: "",
    is_active: true,
  });
  const [error, setError] = useState({});
  useEffect(() => {
    if (open) {
      handleReset();
    }
  }, [open]);

  const handleReset = () => {
    setForm({
      name: data?.name || "",
      start_year: data?.start_year || "",
      end_year: data?.end_year || "",
      is_active: data?.is_active || true,
    });
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error[name]) {
      setError((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const handleSubmit = () => {
    let err = {};
    if (!form?.name) {
      err.name = "Name is required";
    }
    if (!form?.start_year) {
      err.start_year = "Start year is required";
    }
    if (!form?.end_year) {
      err.end_year = "End year is required";
    }

    setError(err);
    if (Object.keys(err).length == 0) {
      if (data) {
        handleUpdate();
      } else {
        handleCreate();
      }
    }
  };
  const handleCreate = () => {
    setLoading(true);
    createSessionApi(form)
      .then((res) => {
        toast.success("Session created successfully");
        afterSubmit();
      })
      .catch((err) => {
        const backendErrors = err?.response?.data?.errors;
        if (backendErrors && typeof backendErrors === "object") {
          setError((prev) => ({
            ...prev,
            ...normalizeBackendErrors(backendErrors),
          }));
        }
        toast.error(
          err?.response?.data?.message ||
            err?.response?.data?.error ||
            "Something went wrong",
        );
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const handleUpdate = () => {
    setLoading(true);
    updateSessionApi(data.id, form)
      .then((res) => {
        toast.success("Session updated successfully");
        afterSubmit();
      })
      .catch((err) => {
        const backendErrors = err?.response?.data?.errors;
        if (backendErrors && typeof backendErrors === "object") {
          setError((prev) => ({
            ...prev,
            ...normalizeBackendErrors(backendErrors),
          }));
        }
        toast.error(
          err?.response?.data?.message ||
            err?.response?.data?.error ||
            "Something went wrong",
        );
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="gap-6">
        <DialogHeader>
          <DialogTitle>{data ? "Update Session" : "Add Session"}</DialogTitle>
        </DialogHeader>
        <ScrollArea className="max-h-[55vh]">
          <div className="space-y-4">
            <div>
              <Label htmlFor="name">Session Name</Label>
              <Input
                id="name"
                placeholder="e.g. 2026-2027"
                name="name"
                value={form.name}
                onChange={handleFormChange}
                invalid={error.name}
              />
              {error.name && <FormFeedback>{error.name}</FormFeedback>}
            </div>
            <div>
              <Label htmlFor="start_year">Start Year</Label>
              <Input
                id="start_year"
                type="number"
                placeholder="e.g. 2026"
                name="start_year"
                value={form.start_year}
                onChange={handleFormChange}
                invalid={error.start_year}
              />
              {error.start_year && (
                <FormFeedback>{error.start_year}</FormFeedback>
              )}
            </div>
            <div>
              <Label htmlFor="end_year">End Year</Label>
              <Input
                id="end_year"
                type="number"
                placeholder="e.g. 2027"
                name="end_year"
                value={form.end_year}
                onChange={handleFormChange}
                invalid={error.end_year}
              />
              {error.end_year && <FormFeedback>{error.end_year}</FormFeedback>}
            </div>

            <div className="flex gap-2 items-center">
              <Checkbox
                id="is_active"
                name="is_active"
                checked={form.is_active}
                onCheckedChange={(checked) =>
                  setForm((prev) => ({ ...prev, is_active: checked }))
                }
              />
              <label
                className="text-sm font-medium leading-none text-muted-foreground opacity-80"
                htmlFor="is_active"
              >
                Mark as Active
              </label>
            </div>
          </div>
        </ScrollArea>
        <DialogFooter className="flex gap-2">
          <Button variant="outline" disabled={loading} onClick={onClose}>
            Cancel
          </Button>
          <Button disabled={loading} onClick={handleSubmit}>
            {loading && (
              <LoaderCircle className="animate-spin mr-1.5 h-4 w-4" />
            )}
            {data ? "Update" : "Submit"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
};

export default AddSessionDialog;
