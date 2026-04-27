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
import { createBookSizeApi, updateBookSizeApi } from "@/service/masterService";
import { toast } from "react-toastify";
import { normalizeBackendErrors } from "@/lib/utils";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import FormFeedback from "@/components/custom/FormFeedback";
import { Checkbox } from "@/components/ui/checkbox";

const AddBookSizeDialog = ({ open, onClose, afterSubmit, data }) => {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    code: "",
    trimmed_width_cm: "",
    trimmed_height_cm: "",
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
      code: data?.code || "",
      trimmed_width_cm: data?.trimmed_width_cm || "",
      trimmed_height_cm: data?.trimmed_height_cm || "",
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
    if (!form?.code) {
      err.code = "Code is required";
    }
    if (!form?.trimmed_width_cm) {
      err.trimmed_width_cm = "Trimmed width is required";
    }
    if (!form?.trimmed_height_cm) {
      err.trimmed_height_cm = "Trimmed height is required";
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
    createBookSizeApi(form)
      .then((res) => {
        toast.success("Book size created successfully");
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
    updateBookSizeApi(data.id, form)
      .then((res) => {
        toast.success("Book size updated successfully");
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
          <DialogTitle>
            {data ? "Update Book Size" : "Add Book Size"}
          </DialogTitle>
        </DialogHeader>
        <ScrollArea className="max-h-[55vh]">
          <div className="space-y-4">
            <div>
              <Label htmlFor="name">Book Size Name</Label>
              <Input
                id="name"
                placeholder="e.g. A4"
                name="name"
                value={form.name}
                onChange={handleFormChange}
                invalid={error.name}
              />
              {error.name && <FormFeedback>{error.name}</FormFeedback>}
            </div>
            <div>
              <Label htmlFor="code">Book Size Code</Label>
              <Input
                id="code"
                placeholder="e.g. SZ001"
                name="code"
                value={form.code}
                onChange={(e) =>
                  handleFormChange({
                    ...e,
                    target: {
                      ...e.target,
                      name: "code",
                      value: e.target.value.toUpperCase(),
                    },
                  })
                }
                invalid={error.code}
              />
              {error.code && <FormFeedback>{error.code}</FormFeedback>}
            </div>
            <div>
              <Label htmlFor="trimmed_width_cm">Trimmed Width (cm)</Label>
              <Input
                id="trimmed_width_cm"
                type="number"
                placeholder="e.g. 21.0"
                name="trimmed_width_cm"
                value={form.trimmed_width_cm}
                onChange={handleFormChange}
                invalid={error.trimmed_width_cm}
              />
              {error.trimmed_width_cm && (
                <FormFeedback>{error.trimmed_width_cm}</FormFeedback>
              )}
            </div>
            <div>
              <Label htmlFor="trimmed_height_cm">Trimmed Height (cm)</Label>
              <Input
                id="trimmed_height_cm"
                type="number"
                placeholder="e.g. 29.7"
                name="trimmed_height_cm"
                value={form.trimmed_height_cm}
                onChange={handleFormChange}
                invalid={error.trimmed_height_cm}
              />
              {error.trimmed_height_cm && (
                <FormFeedback>{error.trimmed_height_cm}</FormFeedback>
              )}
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

export default AddBookSizeDialog;
