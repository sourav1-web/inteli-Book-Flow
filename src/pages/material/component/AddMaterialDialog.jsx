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
import { createMaterialApi, updateMaterialApi } from "@/service/masterService";
import { toast } from "react-toastify";
import { normalizeBackendErrors } from "@/lib/utils";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import FormFeedback from "@/components/custom/FormFeedback";
import { Checkbox } from "@/components/ui/checkbox";
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { MATERIAL_UNIT_OPTION } from "@/lib/constant";

const AddMaterialDialog = ({ open, onClose, afterSubmit, data }) => {
  const [loading, setLoading] = useState(false);
  const [form, setForm] = useState({
    name: "",
    code: "",
    gsm: "",
    specification: "",
    default_unit: "",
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
      gsm: data?.gsm || "",
      specification: data?.specification || "",
      default_unit: data?.default_unit || "",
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
    if (!form?.gsm) {
      err.gsm = "GSM is required";
    }
    if (!form?.specification) {
      err.specification = "Specification is required";
    }
    if (!form?.default_unit) {
      err.default_unit = "Default Unit is required";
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
    createMaterialApi(form)
      .then((res) => {
        toast.success("Material created successfully");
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
    updateMaterialApi(data.id, form)
      .then((res) => {
        toast.success("Material updated successfully");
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
          <DialogTitle>{data ? "Update Material" : "Add Material"}</DialogTitle>
        </DialogHeader>
        <ScrollArea className="max-h-[55vh]">
          <div className="space-y-4">
            <div>
              <Label htmlFor="name">Material Name</Label>
              <Input
                id="name"
                placeholder="e.g. 70 GSM Maplitho Paper"
                name="name"
                value={form.name}
                onChange={handleFormChange}
                invalid={error.name}
              />
              {error.name && <FormFeedback>{error.name}</FormFeedback>}
            </div>
            <div>
              <Label htmlFor="code">Material Code</Label>
              <Input
                id="code"
                placeholder="e.g. MAT-001"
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
              <Label htmlFor="gsm">GSM</Label>
              <Input
                id="gsm"
                placeholder="e.g. 70"
                name="gsm"
                value={form.gsm}
                onChange={handleFormChange}
                invalid={error.gsm}
              />
              {error.gsm && <FormFeedback>{error.gsm}</FormFeedback>}
            </div>
            <div>
              <Label htmlFor="specification">Specification</Label>
              <Input
                id="specification"
                placeholder="e.g. 84 CM Reel"
                name="specification"
                value={form.specification}
                onChange={handleFormChange}
                invalid={error.specification}
              />
              {error.specification && (
                <FormFeedback>{error.specification}</FormFeedback>
              )}
            </div>
            <div>
              <Label htmlFor="default_unit">Default Unit</Label>
              <Select
                value={form.default_unit}
                onValueChange={(value) =>
                  setForm((prev) => ({ ...prev, default_unit: value }))
                }
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select a unit" />
                </SelectTrigger>
                <SelectContent>
                  {MATERIAL_UNIT_OPTION.map((option) => (
                    <SelectItem key={option.value} value={option.value}>
                      {option.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              {error.default_unit && (
                <FormFeedback>{error.default_unit}</FormFeedback>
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

export default AddMaterialDialog;
