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
import { toast } from "react-toastify";
import { cn, normalizeBackendErrors } from "@/lib/utils";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import FormFeedback from "@/components/custom/FormFeedback";
import { Checkbox } from "@/components/ui/checkbox";
import Select, { components } from "react-select";
import { searchPrinterUsersApi } from "@/service/searchService";
import { createPrinterApi, updatePrinterApi } from "@/service/printerService";
import { Textarea } from "@/components/ui/textarea";

const ScrollableMenuList = (props) => (
  <div onWheel={(e) => e.stopPropagation()}>
    <components.MenuList {...props} />
  </div>
);

const emailRegex = /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/;
const phoneRegex = /^(?:\+91|0)?[6-9]\d{9}$/;

const AddPrinterDialog = ({ open, onClose, afterSubmit, data }) => {
  const [loading, setLoading] = useState(false);
  const [representativeOptions, setRepresentativeOptions] = useState([]);
  const [representativeOptionsLoading, setRepresentativeOptionsLoading] =
    useState(false);
  const [form, setForm] = useState({
    code: "",
    name: "",
    contact_person: "",
    email: "",
    phone_number: "",
    address: "",
    representative: "",
    is_active: true,
  });
  const [error, setError] = useState({});

  useEffect(() => {
    if (open) {
      handleReset();
      setError({});
      fetchRepresentatives();
    }
  }, [open]);

  const handleReset = () => {
    setForm({
      code: data?.code || "",
      name: data?.name || "",
      contact_person: data?.contact_person || "",
      email: data?.email || "",
      phone_number: data?.phone_number || "",
      address: data?.address || "",
      representative: data?.representative || "",
      is_active: data?.is_active !== undefined ? data?.is_active : true,
    });
  };

  const handleFormChange = (e) => {
    const { name, value } = e.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    let newErr = { ...error };

    if (name === "email") {
      if (value && !emailRegex.test(value.trim())) {
        newErr.email = "Invalid email format";
      } else {
        newErr.email = "";
      }
    } else if (name === "phone_number") {
      if (value && !phoneRegex.test(value.trim())) {
        newErr.phone_number = "Invalid Number";
      } else {
        newErr.phone_number = "";
      }
    } else if (value && newErr[name]) {
      newErr[name] = "";
    }

    setError(newErr);
  };

  const setField = (name, value) => {
    setForm((prev) => ({ ...prev, [name]: value }));
    if (error[name]) {
      setError((prev) => ({ ...prev, [name]: "" }));
    }
  };

  const fetchRepresentatives = () => {
    setRepresentativeOptionsLoading(true);
    searchPrinterUsersApi()
      .then((res) => {
        setRepresentativeOptions(res?.data || []);
      })
      .catch((err) => {
        toast.error(
          err?.response?.data?.message ||
            err?.response?.data?.error ||
            "Something went wrong",
        );
      })
      .finally(() => {
        setRepresentativeOptionsLoading(false);
      });
  };

  const handleSubmit = () => {
    let err = {};

    if (!form?.code?.trim()) {
      err.code = "Code is required";
    } else {
      form.code = form.code.toUpperCase();
    }

    if (!form?.name?.trim()) {
      err.name = "Name is required";
    }

    if (!form?.contact_person?.trim()) {
      err.contact_person = "Contact Person is required";
    }

    if (!form?.email?.trim()) {
      err.email = "Email is required";
    } else if (!emailRegex.test(form.email.trim())) {
      err.email = "Invalid email format";
    }

    if (!form?.phone_number?.trim()) {
      err.phone_number = "Phone Number is required";
    } else if (!phoneRegex.test(form.phone_number.trim())) {
      err.phone_number = "Invalid phone number";
    }

    if (!form?.address?.trim()) {
      err.address = "Address is required";
    }

    if (!form?.representative) {
      err.representative = "Representative is required";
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
    createPrinterApi(form)
      .then((res) => {
        toast.success("Printer created successfully");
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
    updatePrinterApi(data.id, form)
      .then((res) => {
        toast.success("Printer updated successfully");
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
      <DialogContent className="gap-6 md:max-w-xl!">
        <DialogHeader>
          <DialogTitle>{data ? "Update Printer" : "Add Printer"}</DialogTitle>
        </DialogHeader>
        <ScrollArea className="max-h-[55vh]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                placeholder="e.g. Acme Printing Press"
                name="name"
                value={form.name}
                onChange={handleFormChange}
                invalid={error.name}
              />
              {error.name && <FormFeedback>{error.name}</FormFeedback>}
            </div>
            <div>
              <Label htmlFor="code">Code</Label>
              <Input
                id="code"
                placeholder="e.g. PRN-001"
                name="code"
                value={form.code}
                onChange={(e) =>
                  handleFormChange({
                    target: {
                      name: "code",
                      value: e.target.value?.toUpperCase(),
                    },
                  })
                }
                invalid={error.code}
              />
              {error.code && <FormFeedback>{error.code}</FormFeedback>}
            </div>
            <div>
              <Label htmlFor="contact_person">Contact Person</Label>
              <Input
                id="contact_person"
                placeholder="e.g. John Doe"
                name="contact_person"
                value={form.contact_person}
                onChange={handleFormChange}
                invalid={error.contact_person}
              />
              {error.contact_person && (
                <FormFeedback>{error.contact_person}</FormFeedback>
              )}
            </div>

            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                placeholder="e.g. contact@acmeprinting.com"
                name="email"
                value={form.email}
                onChange={handleFormChange}
                invalid={error.email}
              />
              {error.email && <FormFeedback>{error.email}</FormFeedback>}
            </div>

            <div>
              <Label htmlFor="phone_number">Phone Number</Label>
              <Input
                id="phone_number"
                placeholder="e.g. +91-9876543210"
                name="phone_number"
                value={form.phone_number}
                onChange={handleFormChange}
                invalid={error.phone_number}
              />
              {error.phone_number && (
                <FormFeedback>{error.phone_number}</FormFeedback>
              )}
            </div>
            <div>
              <Label htmlFor="representative">Representative</Label>
              <Select
                unstyled
                classNamePrefix="rs"
                isClearable
                options={representativeOptions}
                value={
                  representativeOptions.find(
                    (o) => o.value === form.representative,
                  ) || null
                }
                onChange={(opt) => setField("representative", opt?.value || "")}
                isLoading={representativeOptionsLoading}
                menuPortalTarget={document.body}
                menuPosition="fixed"
                menuPlacement="auto"
                styles={{
                  menuPortal: (base) => ({ ...base, zIndex: 9999 }),
                }}
                components={{ MenuList: ScrollableMenuList }}
                classNames={{
                  control: () =>
                    cn(
                      "rs__control",
                      error.representative && "border-destructive",
                    ),
                }}
              />
              {error.representative && (
                <FormFeedback>{error.representative}</FormFeedback>
              )}
            </div>
            <div className="md:col-span-2">
              <Label htmlFor="address">Address</Label>
              <Textarea
                id="address"
                placeholder="e.g. 123 Industrial Area, Bhubaneswar, Odisha"
                name="address"
                value={form.address}
                onChange={handleFormChange}
                invalid={error.address}
              />
              {error.address && <FormFeedback>{error.address}</FormFeedback>}
            </div>
          </div>

          <div className="flex gap-2 items-center mt-4">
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

export default AddPrinterDialog;
