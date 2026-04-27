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
  createBookColorApi,
  updateBookColorApi,
} from "@/service/masterService";
import { toast } from "react-toastify";
import { normalizeBackendErrors } from "@/lib/utils";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import FormFeedback from "@/components/custom/FormFeedback";
import { Checkbox } from "@/components/ui/checkbox";

const AddBookColorDialog = ({ open, onClose, afterSubmit, data }) => {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    code: "",
    text_colour_count: "",
    cover_colour_count: "",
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
      text_colour_count: data?.text_colour_count || "",
      cover_colour_count: data?.cover_colour_count || "",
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
    if (!form?.text_colour_count) {
      err.text_colour_count = "Text colour count is required";
    }
    if (!form?.cover_colour_count) {
      err.cover_colour_count = "Cover colour count is required";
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
    createBookColorApi(form)
      .then((res) => {
        toast.success("Book color created successfully");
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
    updateBookColorApi(data.id, form)
      .then((res) => {
        toast.success("Book color updated successfully");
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
            {data ? "Update Book Color" : "Add Book Color"}
          </DialogTitle>
        </DialogHeader>
        <ScrollArea className="max-h-[55vh]">
          <div className="space-y-4">
            <div>
              <Label htmlFor="name">Book Color Name</Label>
              <Input
                id="name"
                placeholder="e.g. 4+4 Colour"
                name="name"
                value={form.name}
                onChange={handleFormChange}
                invalid={error.name}
              />
              {error.name && <FormFeedback>{error.name}</FormFeedback>}
            </div>
            <div>
              <Label htmlFor="code">Book Color Code</Label>
              <Input
                id="code"
                placeholder="e.g. CLR001"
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
              <Label htmlFor="text_colour_count">Text Colour Count</Label>
              <Input
                id="text_colour_count"
                type="number"
                placeholder="e.g. 4"
                name="text_colour_count"
                value={form.text_colour_count}
                onChange={handleFormChange}
                invalid={error.text_colour_count}
              />
              {error.text_colour_count && (
                <FormFeedback>{error.text_colour_count}</FormFeedback>
              )}
            </div>
            <div>
              <Label htmlFor="cover_colour_count">Cover Colour Count</Label>
              <Input
                id="cover_colour_count"
                type="number"
                placeholder="e.g. 4"
                name="cover_colour_count"
                value={form.cover_colour_count}
                onChange={handleFormChange}
                invalid={error.cover_colour_count}
              />
              {error.cover_colour_count && (
                <FormFeedback>{error.cover_colour_count}</FormFeedback>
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

export default AddBookColorDialog;
