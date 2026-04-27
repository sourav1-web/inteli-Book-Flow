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
import {
  createPrintingOrderApi,
  updatePrintingOrderApi,
} from "@/service/printingOrderService";
import { toast } from "react-toastify";
import { cn, normalizeBackendErrors } from "@/lib/utils";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import FormFeedback from "@/components/custom/FormFeedback";
import { Checkbox } from "@/components/ui/checkbox";
import Select, { components } from "react-select";
import {
  searchSessionApi,
  searchPrinterApi,
  searchBookApi,
  searchRateCardApi,
} from "@/service/searchService";

const ScrollableMenuList = (props) => (
  <div onWheel={(e) => e.stopPropagation()}>
    <components.MenuList {...props} />
  </div>
);

const AddPrintingOrderDialog = ({ open, onClose, afterSubmit, data }) => {
  const [loading, setLoading] = useState(false);
  const [sessionOptions, setSessionOptions] = useState([]);
  const [printerOptions, setPrinterOptions] = useState([]);
  const [bookOptions, setBookOptions] = useState([]);
  const [rateCardOptions, setRateCardOptions] = useState([]);

  const [sessionLoading, setSessionLoading] = useState(false);
  const [printerLoading, setPrinterLoading] = useState(false);
  const [bookLoading, setBookLoading] = useState(false);
  const [rateCardLoading, setRateCardLoading] = useState(false);

  const [form, setForm] = useState({
    session: "",
    printer: "",
    book: "",
    rate_card: "",
    order_no: "",
    tbpm_file_no: "",
    order_date: "",
    printer_code_no: "",
    copies_to_print: "",
    total_bundles: "",
    delivery_schedule_days: "",
    blocks_or_urban_points: "",
    is_active: true,
  });
  const [error, setError] = useState({});

  useEffect(() => {
    if (open) {
      handleReset();
      setError({});
      fetchAllOptions();
    }
  }, [open]);

  const handleReset = () => {
    setForm({
      session: data?.session || "",
      printer: data?.printer || "",
      book: data?.book || "",
      rate_card: data?.rate_card || "",
      order_no: data?.order_no || "",
      tbpm_file_no: data?.tbpm_file_no || "",
      order_date: data?.order_date || "",
      printer_code_no: data?.printer_code_no || "",
      copies_to_print: data?.copies_to_print || "",
      total_bundles: data?.total_bundles || "",
      delivery_schedule_days: data?.delivery_schedule_days || "",
      blocks_or_urban_points: data?.blocks_or_urban_points || "",
      is_active: data?.is_active !== undefined ? data?.is_active : true,
    });
  };

  const fetchAllOptions = () => {
    fetchSessions();
    fetchPrinters();
    fetchBooks();
    fetchRateCards();
  };

  const fetchSessions = () => {
    setSessionLoading(true);
    searchSessionApi()
      .then((res) => {
        setSessionOptions(res?.data || []);
      })
      .catch((err) => {
        toast.error(
          err?.response?.data?.message ||
            err?.response?.data?.error ||
            "Failed to fetch sessions"
        );
      })
      .finally(() => {
        setSessionLoading(false);
      });
  };

  const fetchPrinters = () => {
    setPrinterLoading(true);
    searchPrinterApi()
      .then((res) => {
        setPrinterOptions(res?.data || []);
      })
      .catch((err) => {
        toast.error(
          err?.response?.data?.message ||
            err?.response?.data?.error ||
            "Failed to fetch printers"
        );
      })
      .finally(() => {
        setPrinterLoading(false);
      });
  };

  const fetchBooks = () => {
    setBookLoading(true);
    searchBookApi()
      .then((res) => {
        setBookOptions(res?.data || []);
      })
      .catch((err) => {
        toast.error(
          err?.response?.data?.message ||
            err?.response?.data?.error ||
            "Failed to fetch books"
        );
      })
      .finally(() => {
        setBookLoading(false);
      });
  };

  const fetchRateCards = () => {
    setRateCardLoading(true);
    searchRateCardApi()
      .then((res) => {
        setRateCardOptions(res?.data || []);
      })
      .catch((err) => {
        toast.error(
          err?.response?.data?.message ||
            err?.response?.data?.error ||
            "Failed to fetch rate cards"
        );
      })
      .finally(() => {
        setRateCardLoading(false);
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

  const handleSubmit = () => {
    let err = {};

    if (!form?.session) {
      err.session = "Session is required";
    }

    if (!form?.printer) {
      err.printer = "Printer is required";
    }

    if (!form?.book) {
      err.book = "Book is required";
    }

    if (!form?.rate_card) {
      err.rate_card = "Rate Card is required";
    }

    if (!form?.order_no?.trim()) {
      err.order_no = "Order No is required";
    }

    if (!form?.tbpm_file_no?.trim()) {
      err.tbpm_file_no = "TBPM File No is required";
    }

    if (!form?.order_date) {
      err.order_date = "Order Date is required";
    }

    if (!form?.printer_code_no?.trim()) {
      err.printer_code_no = "Printer Code No is required";
    }

    if (!form?.copies_to_print) {
      err.copies_to_print = "Copies to Print is required";
    } else if (parseInt(form.copies_to_print) <= 0) {
      err.copies_to_print = "Copies must be greater than 0";
    }

    if (!form?.total_bundles) {
      err.total_bundles = "Total Bundles is required";
    } else if (parseInt(form.total_bundles) <= 0) {
      err.total_bundles = "Bundles must be greater than 0";
    }

    if (!form?.delivery_schedule_days) {
      err.delivery_schedule_days = "Delivery Days is required";
    } else if (parseInt(form.delivery_schedule_days) <= 0) {
      err.delivery_schedule_days = "Days must be greater than 0";
    }

    if (!form?.blocks_or_urban_points?.trim()) {
      err.blocks_or_urban_points = "Blocks or Urban Points is required";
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
    createPrintingOrderApi(form)
      .then((res) => {
        toast.success("Printing order created successfully");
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
            "Something went wrong"
        );
      })
      .finally(() => {
        setLoading(false);
      });
  };

  const handleUpdate = () => {
    setLoading(true);
    updatePrintingOrderApi(data.id, form)
      .then((res) => {
        toast.success("Printing order updated successfully");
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
            "Something went wrong"
        );
      })
      .finally(() => {
        setLoading(false);
      });
  };

  return (
    <Dialog open={open} onOpenChange={onClose}>
      <DialogContent className="gap-6 md:max-w-2xl!">
        <DialogHeader>
          <DialogTitle>
            {data ? "Update Printing Order" : "Add Printing Order"}
          </DialogTitle>
        </DialogHeader>
        <ScrollArea className="max-h-[60vh]">
          <div className="space-y-5 pr-4">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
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
                  isLoading={sessionLoading}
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
                {error.session && (
                  <FormFeedback>{error.session}</FormFeedback>
                )}
              </div>

              <div>
                <Label htmlFor="printer">Printer</Label>
                <Select
                  unstyled
                  classNamePrefix="rs"
                  isClearable
                  options={printerOptions}
                  value={
                    printerOptions.find((o) => o.value === form.printer) || null
                  }
                  onChange={(opt) => setField("printer", opt?.value || "")}
                  isLoading={printerLoading}
                  menuPortalTarget={document.body}
                  menuPosition="fixed"
                  menuPlacement="auto"
                  styles={{
                    menuPortal: (base) => ({ ...base, zIndex: 9999 }),
                  }}
                  components={{ MenuList: ScrollableMenuList }}
                  classNames={{
                    control: () =>
                      cn("rs__control", error.printer && "border-destructive"),
                  }}
                />
                {error.printer && (
                  <FormFeedback>{error.printer}</FormFeedback>
                )}
              </div>

              <div>
                <Label htmlFor="book">Book</Label>
                <Select
                  unstyled
                  classNamePrefix="rs"
                  isClearable
                  options={bookOptions}
                  value={
                    bookOptions.find((o) => o.value === form.book) || null
                  }
                  onChange={(opt) => setField("book", opt?.value || "")}
                  isLoading={bookLoading}
                  menuPortalTarget={document.body}
                  menuPosition="fixed"
                  menuPlacement="auto"
                  styles={{
                    menuPortal: (base) => ({ ...base, zIndex: 9999 }),
                  }}
                  components={{ MenuList: ScrollableMenuList }}
                  classNames={{
                    control: () =>
                      cn("rs__control", error.book && "border-destructive"),
                  }}
                />
                {error.book && <FormFeedback>{error.book}</FormFeedback>}
              </div>

              <div>
                <Label htmlFor="rate_card">Rate Card</Label>
                <Select
                  unstyled
                  classNamePrefix="rs"
                  isClearable
                  options={rateCardOptions}
                  value={
                    rateCardOptions.find((o) => o.value === form.rate_card) ||
                    null
                  }
                  onChange={(opt) => setField("rate_card", opt?.value || "")}
                  isLoading={rateCardLoading}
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
                        error.rate_card && "border-destructive"
                      ),
                  }}
                />
                {error.rate_card && (
                  <FormFeedback>{error.rate_card}</FormFeedback>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <Label htmlFor="order_no">Order No</Label>
                <Input
                  id="order_no"
                  placeholder="e.g. PO-2026-0001"
                  name="order_no"
                  value={form.order_no}
                  onChange={handleFormChange}
                  invalid={error.order_no}
                />
                {error.order_no && (
                  <FormFeedback>{error.order_no}</FormFeedback>
                )}
              </div>

              <div>
                <Label htmlFor="tbpm_file_no">TBPM File No</Label>
                <Input
                  id="tbpm_file_no"
                  placeholder="e.g. TBPM/2026/001"
                  name="tbpm_file_no"
                  value={form.tbpm_file_no}
                  onChange={handleFormChange}
                  invalid={error.tbpm_file_no}
                />
                {error.tbpm_file_no && (
                  <FormFeedback>{error.tbpm_file_no}</FormFeedback>
                )}
              </div>

              <div>
                <Label htmlFor="order_date">Order Date</Label>
                <Input
                  id="order_date"
                  type="date"
                  name="order_date"
                  value={form.order_date}
                  onChange={handleFormChange}
                  invalid={error.order_date}
                />
                {error.order_date && (
                  <FormFeedback>{error.order_date}</FormFeedback>
                )}
              </div>

              <div>
                <Label htmlFor="printer_code_no">Printer Code No</Label>
                <Input
                  id="printer_code_no"
                  placeholder="e.g. PR-001"
                  name="printer_code_no"
                  value={form.printer_code_no}
                  onChange={handleFormChange}
                  invalid={error.printer_code_no}
                />
                {error.printer_code_no && (
                  <FormFeedback>{error.printer_code_no}</FormFeedback>
                )}
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
              <div>
                <Label htmlFor="copies_to_print">Copies to Print</Label>
                <Input
                  id="copies_to_print"
                  type="number"
                  placeholder="e.g. 10000"
                  name="copies_to_print"
                  value={form.copies_to_print}
                  onChange={handleFormChange}
                  invalid={error.copies_to_print}
                />
                {error.copies_to_print && (
                  <FormFeedback>{error.copies_to_print}</FormFeedback>
                )}
              </div>

              <div>
                <Label htmlFor="total_bundles">Total Bundles</Label>
                <Input
                  id="total_bundles"
                  type="number"
                  placeholder="e.g. 100"
                  name="total_bundles"
                  value={form.total_bundles}
                  onChange={handleFormChange}
                  invalid={error.total_bundles}
                />
                {error.total_bundles && (
                  <FormFeedback>{error.total_bundles}</FormFeedback>
                )}
              </div>

              <div>
                <Label htmlFor="delivery_schedule_days">
                  Delivery Days
                </Label>
                <Input
                  id="delivery_schedule_days"
                  type="number"
                  placeholder="e.g. 30"
                  name="delivery_schedule_days"
                  value={form.delivery_schedule_days}
                  onChange={handleFormChange}
                  invalid={error.delivery_schedule_days}
                />
                {error.delivery_schedule_days && (
                  <FormFeedback>{error.delivery_schedule_days}</FormFeedback>
                )}
              </div>
            </div>

            <div>
              <Label htmlFor="blocks_or_urban_points">
                Blocks or Urban Points
              </Label>
              <Input
                id="blocks_or_urban_points"
                placeholder="e.g. Block A, Block B"
                name="blocks_or_urban_points"
                value={form.blocks_or_urban_points}
                onChange={handleFormChange}
                invalid={error.blocks_or_urban_points}
              />
              {error.blocks_or_urban_points && (
                <FormFeedback>{error.blocks_or_urban_points}</FormFeedback>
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

export default AddPrintingOrderDialog;
