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
import {
  createBookFormatApi,
  updateBookFormatApi,
} from "@/service/masterService";
import { toast } from "react-toastify";
import { normalizeBackendErrors } from "@/lib/utils";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import FormFeedback from "@/components/custom/FormFeedback";
import { Checkbox } from "@/components/ui/checkbox";

const AddBookFormatDialog = ({ open, onClose, afterSubmit, data }) => {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    code: "",
    format_count: "",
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
      format_count: data?.format_count || "",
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
    if (!form?.format_count) {
      err.format_count = "Format count is required";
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
    createBookFormatApi(form)
      .then((res) => {
        toast.success("Book format created successfully");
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
    updateBookFormatApi(data.id, form)
      .then((res) => {
        toast.success("Book format updated successfully");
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
            {data ? "Update Book Format" : "Add Book Format"}
          </DialogTitle>
        </DialogHeader>
        <ScrollArea className="max-h-[55vh]">
          <div className="space-y-4">
            <div>
              <Label htmlFor="name">Book Format Name</Label>
              <Input
                id="name"
                placeholder="e.g. 32 Pages"
                name="name"
                value={form.name}
                onChange={handleFormChange}
                invalid={error.name}
              />
              {error.name && <FormFeedback>{error.name}</FormFeedback>}
            </div>
            <div>
              <Label htmlFor="code">Book Format Code</Label>
              <Input
                id="code"
                placeholder="e.g. FMT001"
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
              <Label htmlFor="format_count">Format Count</Label>
              <Input
                id="format_count"
                type="number"
                placeholder="e.g. 32"
                name="format_count"
                value={form.format_count}
                onChange={handleFormChange}
                invalid={error.format_count}
              />
              {error.format_count && (
                <FormFeedback>{error.format_count}</FormFeedback>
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

export default AddBookFormatDialog;
