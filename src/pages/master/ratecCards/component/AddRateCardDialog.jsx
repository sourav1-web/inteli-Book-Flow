import React, { useEffect, useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import { LoaderCircle } from "lucide-react";
import { ScrollArea } from "@/components/ui/scroll-area";
import { createRateCardApi, updateRateCardApi } from "@/service/masterService";
import { toast } from "react-toastify";
import { cn, normalizeBackendErrors } from "@/lib/utils";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import FormFeedback from "@/components/custom/FormFeedback";
import { Checkbox } from "@/components/ui/checkbox";
import Select, { components } from "react-select";
import { searchSessionApi } from "@/service/searchService";

const ScrollableMenuList = (props) => (
  <div onWheel={(e) => e.stopPropagation()}>
    <components.MenuList {...props} />
  </div>
);

const AddRateCardDialog = ({ open, onClose, afterSubmit, data }) => {
  const [loading, setLoading] = useState(false);
  const [sessionOptions, setSessionOptions] = useState([]);
  const [sessionOptionsLoading, setSessionOptionsLoading] = useState(false);
  const [form, setForm] = useState({
    session: "",
    title: "",
    effective_from: "",
    effective_to: "",
    black_print_rate: "",
    colour_print_rate: "",
    cover_print_rate: "",
    centre_stitch_rate: "",
    perfect_binding_rate: "",
    is_active: true,
  });
  const [error, setError] = useState({});

  useEffect(() => {
    if (open) {
      handleReset();
      setError({});
      fetchSessions();
    }
  }, [open]);

  const handleReset = () => {
    setForm({
      session: data?.session || "",
      title: data?.title || "",
      effective_from: data?.effective_from || "",
      effective_to: data?.effective_to || "",
      black_print_rate: data?.black_print_rate || "",
      colour_print_rate: data?.colour_print_rate || "",
      cover_print_rate: data?.cover_print_rate || "",
      centre_stitch_rate: data?.centre_stitch_rate || "",
      perfect_binding_rate: data?.perfect_binding_rate || "",
      is_active: data?.is_active !== undefined ? data?.is_active : true,
    });
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error[name]) {
      setError((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const setField = (name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error[name]) {
      setError((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const fetchSessions = () => {
    setSessionOptionsLoading(true);
    searchSessionApi()
      .then((res) => {
        setSessionOptions(res?.data || []);
      })
      .catch((err) => {
        toast.error(
          err?.response?.data?.message ||
            err?.response?.data?.error ||
            "Something went wrong",
        );
      })
      .finally(() => {
        setSessionOptionsLoading(false);
      });
  };

  const handleSubmit = () => {
    let err = {};

    if (!form?.title?.trim()) {
      err.title = "Title is required";
    }

    if (!form?.session) {
      err.session = "Session is required";
    }

    if (!form?.effective_from) {
      err.effective_from = "Effective From date is required";
    }

    if (!form?.effective_to) {
      err.effective_to = "Effective To date is required";
    }

    if (!form?.black_print_rate) {
      err.black_print_rate = "Black Print Rate is required";
    } else if (parseFloat(form.black_print_rate) <= 0) {
      err.black_print_rate = "Rate must be greater than 0";
    }

    if (!form?.colour_print_rate) {
      err.colour_print_rate = "Colour Print Rate is required";
    } else if (parseFloat(form.colour_print_rate) <= 0) {
      err.colour_print_rate = "Rate must be greater than 0";
    }

    if (!form?.cover_print_rate) {
      err.cover_print_rate = "Cover Print Rate is required";
    } else if (parseFloat(form.cover_print_rate) <= 0) {
      err.cover_print_rate = "Rate must be greater than 0";
    }

    if (!form?.centre_stitch_rate) {
      err.centre_stitch_rate = "Centre Stitch Rate is required";
    } else if (parseFloat(form.centre_stitch_rate) <= 0) {
      err.centre_stitch_rate = "Rate must be greater than 0";
    }

    if (!form?.perfect_binding_rate) {
      err.perfect_binding_rate = "Perfect Binding Rate is required";
    } else if (parseFloat(form.perfect_binding_rate) <= 0) {
      err.perfect_binding_rate = "Rate must be greater than 0";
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
    createRateCardApi(form)
      .then((res) => {
        toast.success("Rate card created successfully");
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
    updateRateCardApi(data.id, form)
      .then((res) => {
        toast.success("Rate card updated successfully");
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
      <DialogContent className="gap-6 max-w-xl!">
        <DialogHeader>
          <DialogTitle>
            {data ? "Update Rate Card" : "Add Rate Card"}
          </DialogTitle>
        </DialogHeader>
        <ScrollArea className="max-h-[55vh]">
          <div className="space-y-5">
            <div className="grid grid-cols-2 gap-4">
              <div>
                <Label htmlFor="title">Title</Label>
                <Input
                  id="title"
                  placeholder="e.g. Rate Card 2026"
                  name="title"
                  value={form.title}
                  onChange={handleFormChange}
                  invalid={error.title}
                />
                {error.title && <FormFeedback>{error.title}</FormFeedback>}
              </div>

              <div>
                <Label htmlFor="session">Session</Label>
                <Select
                  unstyled
                  classNamePrefix="rs"
                  isClearable
                  options={sessionOptions}
                  value={
                    sessionOptions.find((o) => o.value === form.session) || null
                  }
                  onChange={(opt) => setField("session", opt?.value || "")}
                  isLoading={sessionOptionsLoading}
                  menuPortalTarget={document.body}
                  menuPosition="fixed"
                  menuPlacement="auto"
                  styles={{
                    menuPortal: (base) => ({ ...base, zIndex: 9999 }),
                  }}
                  components={{ MenuList: ScrollableMenuList }}
                  classNames={{
                    control: () =>
                      cn("rs__control", error.session && "border-destructive"),
                  }}
                />
                {error.session && <FormFeedback>{error.session}</FormFeedback>}
              </div>

              <div>
                <Label htmlFor="effective_from">Effective From</Label>
                <Input
                  id="effective_from"
                  type="date"
                  name="effective_from"
                  value={form.effective_from}
                  onChange={handleFormChange}
                  invalid={error.effective_from}
                />
                {error.effective_from && (
                  <FormFeedback>{error.effective_from}</FormFeedback>
                )}
              </div>

              <div>
                <Label htmlFor="effective_to">Effective To</Label>
                <Input
                  id="effective_to"
                  type="date"
                  name="effective_to"
                  value={form.effective_to}
                  onChange={handleFormChange}
                  invalid={error.effective_to}
                />
                {error.effective_to && (
                  <FormFeedback>{error.effective_to}</FormFeedback>
                )}
              </div>
            </div>

            <div className="space-y-5">
              <p className="text-sm font-semibold border-b pb-2">
                Printing Rates (₹)
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="black_print_rate">Black Print Rate</Label>
                  <Input
                    id="black_print_rate"
                    type="number"
                    placeholder="e.g. 58.00"
                    name="black_print_rate"
                    step="0.01"
                    value={form.black_print_rate}
                    onChange={handleFormChange}
                    invalid={error.black_print_rate}
                  />
                  {error.black_print_rate && (
                    <FormFeedback>{error.black_print_rate}</FormFeedback>
                  )}
                </div>

                <div>
                  <Label htmlFor="colour_print_rate">Colour Print Rate</Label>
                  <Input
                    id="colour_print_rate"
                    type="number"
                    placeholder="e.g. 62.00"
                    name="colour_print_rate"
                    step="0.01"
                    value={form.colour_print_rate}
                    onChange={handleFormChange}
                    invalid={error.colour_print_rate}
                  />
                  {error.colour_print_rate && (
                    <FormFeedback>{error.colour_print_rate}</FormFeedback>
                  )}
                </div>

                <div>
                  <Label htmlFor="cover_print_rate">Cover Print Rate</Label>
                  <Input
                    id="cover_print_rate"
                    type="number"
                    placeholder="e.g. 200.00"
                    name="cover_print_rate"
                    step="0.01"
                    value={form.cover_print_rate}
                    onChange={handleFormChange}
                    invalid={error.cover_print_rate}
                  />
                  {error.cover_print_rate && (
                    <FormFeedback>{error.cover_print_rate}</FormFeedback>
                  )}
                </div>
              </div>
            </div>

            <div className="space-y-5">
              <p className="text-sm font-semibold border-b pb-2">
                Binding & Finishing Rates (₹)
              </p>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <Label htmlFor="centre_stitch_rate">Centre Stitch Rate</Label>
                  <Input
                    id="centre_stitch_rate"
                    type="number"
                    placeholder="e.g. 70.00"
                    name="centre_stitch_rate"
                    step="0.01"
                    value={form.centre_stitch_rate}
                    onChange={handleFormChange}
                    invalid={error.centre_stitch_rate}
                  />
                  {error.centre_stitch_rate && (
                    <FormFeedback>{error.centre_stitch_rate}</FormFeedback>
                  )}
                </div>

                <div>
                  <Label htmlFor="perfect_binding_rate">
                    Perfect Binding Rate
                  </Label>
                  <Input
                    id="perfect_binding_rate"
                    type="number"
                    placeholder="e.g. 100.00"
                    name="perfect_binding_rate"
                    step="0.01"
                    value={form.perfect_binding_rate}
                    onChange={handleFormChange}
                    invalid={error.perfect_binding_rate}
                  />
                  {error.perfect_binding_rate && (
                    <FormFeedback>{error.perfect_binding_rate}</FormFeedback>
                  )}
                </div>
              </div>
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

export default AddRateCardDialog;
