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
import { createBookApi, updateBookApi } from "@/service/masterService";
import { toast } from "react-toastify";
import { cn, normalizeBackendErrors } from "@/lib/utils";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import FormFeedback from "@/components/custom/FormFeedback";
import Select, { components } from "react-select";
import { Checkbox } from "@/components/ui/checkbox";
import { searchBindingMasterApi, searchBookSizeApi, searchBookTitleApi, searchClassMasterApi, searchColourProfileApi, searchFormatMasterApi, searchSessionApi, searchSubjectMasterApi } from "@/service/searchService";
const ScrollableMenuList = (props) => (
  <div onWheel={(e) => e.stopPropagation()}>
    <components.MenuList {...props} />
  </div>
);

const AddBookDialog = ({ open, onClose, afterSubmit, data }) => {
  const [loading, setLoading] = useState(false);
  const [sessionOptions, setSessionOptions] = useState([]);
  const [bookTitleOptions, setBookTitleOptions] = useState([]);
  const [classMasterOptions, setClassMasterOptions] = useState([]);
  const [subjectMasterOptions, setSubjectMasterOptions] = useState([]);
  const [colorProfileOptions, setColorProfileOptions] = useState([]);
  const [formatMasterOptions, setFormatMasterOptions] = useState([]);
  const [sizeMasterOptions, setSizeMasterOptions] = useState([]);
  const [bindingMasterOptions, setBindingMasterOptions] = useState([]);

  const [sessionListLoading, setSessionListLoading] = useState(false);
  const [bookTitleListLoading, setBookTitleListLoading] = useState(false);
  const [classMasterListLoading, setClassMasterListLoading] = useState(false);
  const [subjectMasterListLoading, setSubjectMasterListLoading] =
    useState(false);
  const [colorProfileListLoading, setColorProfileListLoading] = useState(false);
  const [formatMasterListLoading, setFormatMasterListLoading] = useState(false);
  const [sizeMasterListLoading, setSizeMasterListLoading] = useState(false);
  const [bindingMasterListLoading, setBindingMasterListLoading] =
    useState(false);
  const [form, setForm] = useState({
    session: "",
    book_title: "",
    class_master: "",
    subject_master: "",
    size_master: "",
    format_master: "",
    colour_profile: "",
    binding_master: "",
  });
  const [error, setError] = useState({});
  useEffect(() => {
    if (open) {
      handleReset();
        fetchSessions();
        fetchBookTitlesOption();
        fetchClassMasterOption();
        fetchSubjectMasterOption();
        fetchSizeMasterOption();
        fetchFormatMasterOption();
        fetchColorProfileOption();
        fetchBindingMasterOption();
    }
  }, [open]);

  const handleReset = () => {
    setForm({
      session: data?.session || "",
      book_title: data?.book_title || "",
      class_master: data?.class_master || "",
      subject_master: data?.subject_master || "",
      size_master: data?.size_master || "",
      format_master: data?.format_master || "",
      colour_profile: data?.colour_profile || "",
      binding_master: data?.binding_master || "",
    });
  };


  const setField = (field, value) => {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (error[field]) {
      setError((prev) => ({ ...prev, [field]: "" }));
    }
  };


  const fetchSessions=()=>{
    setSessionListLoading(true);
    searchSessionApi()
    .then((res)=>{
        setSessionOptions(res?.data||[])
    })
    .catch((err)=>{
        toast.error(err?.response?.data?.message || err?.response?.data?.error || "Something went wrong");
    })
    .finally(()=>{
        setSessionListLoading(false);
    })
  }

  const fetchBookTitlesOption=()=>{
    setBookTitleListLoading(true);
    searchBookTitleApi()
    .then((res)=>{
        setBookTitleOptions(res?.data||[])
    })
    .catch((err)=>{
        toast.error(err?.response?.data?.message || err?.response?.data?.error || "Something went wrong");
    })
    .finally(()=>{
        setBookTitleListLoading(false);
    })
  }

  const fetchClassMasterOption=()=>{
    setClassMasterListLoading(true);
    searchClassMasterApi()
    .then((res)=>{
        setClassMasterOptions(res?.data||[])
    })
    .catch((err)=>{
        toast.error(err?.response?.data?.message || err?.response?.data?.error || "Something went wrong");
    })
    .finally(()=>{
        setClassMasterListLoading(false);
    })
  }

  const fetchSubjectMasterOption=()=>{
    setSubjectMasterListLoading(true);
    searchSubjectMasterApi()
    .then((res)=>{
        setSubjectMasterOptions(res?.data||[])
    })
    .catch((err)=>{
        toast.error(err?.response?.data?.message || err?.response?.data?.error || "Something went wrong");
    })
    .finally(()=>{
        setSubjectMasterListLoading(false);
    })
  }

  const fetchSizeMasterOption=()=>{
    setSizeMasterListLoading(true)
    searchBookSizeApi()
    .then((res)=>{
        setSizeMasterOptions(res?.data||[])
    })
    .catch((err)=>{
        toast.error(err?.response?.data?.message || err?.response?.data?.error || "Something went wrong");
    })
    .finally(()=>{
        setSizeMasterListLoading(false);
    })
}

const fetchFormatMasterOption=()=>{
    setFormatMasterListLoading(true)
    searchFormatMasterApi()
    .then((res)=>{
        setFormatMasterOptions(res?.data||[])
    })
    .catch((err)=>{
        toast.error(err?.response?.data?.message || err?.response?.data?.error || "Something went wrong");
    })
    .finally(()=>{
        setFormatMasterListLoading(false);
    })
}

const fetchColorProfileOption=()=>{
    setColorProfileListLoading(true)
    searchColourProfileApi()
    .then((res)=>{
        setColorProfileOptions(res?.data||[])
    })
    .catch((err)=>{
        toast.error(err?.response?.data?.message || err?.response?.data?.error || "Something went wrong");
    })
    .finally(()=>{
        setColorProfileListLoading(false);
    })
}

const fetchBindingMasterOption=()=>{
    setBindingMasterListLoading(true)
    searchBindingMasterApi()
    .then((res)=>{
        setBindingMasterOptions(res?.data||[])
    })
    .catch((err)=>{
        toast.error(err?.response?.data?.message || err?.response?.data?.error || "Something went wrong");
    })
    .finally(()=>{
        setBindingMasterListLoading(false);
    })
}
  const handleSubmit = () => {
    let err = {};
    if (!form?.session) {
      err.session = "Session is required";
    }
    if (!form?.book_title) {
      err.book_title = "Book Title is required";
    }
    if (!form?.class_master) {
      err.class_master = "Class Master is required";
    }
    if (!form?.subject_master) {
      err.subject_master = "Subject Master is required";
    }
    if (!form?.size_master) {
      err.size_master = "Size Master is required";
    }
    if (!form?.format_master) {
      err.format_master = "Format Master is required";
    }
    if (!form?.colour_profile) {
      err.colour_profile = "Colour Profile is required";
    }
    if (!form?.binding_master) {
      err.binding_master = "Binding Master is required";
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
    createBookApi(form)
      .then((res) => {
        toast.success("Book created successfully");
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
    updateBookApi(data.id, form)
      .then((res) => {
        toast.success("Book updated successfully");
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
          <DialogTitle>{data ? "Update Book" : "Add Book"}</DialogTitle>
        </DialogHeader>
        <ScrollArea className="max-h-[55vh]">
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
                isLoading={sessionListLoading}
                menuPortalTarget={document.body}
                menuPosition="fixed"
                menuShouldScrollIntoView={false}
                captureMenuScroll={false}
                menuShouldBlockScroll={false}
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
              <Label htmlFor="book_title">Book Title</Label>
              <Select
                unstyled
                classNamePrefix="rs"
                isClearable
                options={bookTitleOptions}
                value={
                  bookTitleOptions.find((o) => o.value === form.book_title) ||
                  null
                }
                onChange={(opt) => setField("book_title", opt?.value || "")}
                isLoading={bookTitleListLoading}
                menuPortalTarget={document.body}
                menuPosition="fixed"
                menuShouldScrollIntoView={false}
                captureMenuScroll={false}
                menuShouldBlockScroll={false}
                menuPlacement="auto"
                styles={{
                  menuPortal: (base) => ({ ...base, zIndex: 9999 }),
                }}
                components={{ MenuList: ScrollableMenuList }}
                classNames={{
                  control: () =>
                    cn("rs__control", error.book_title && "border-destructive"),
                }}
              />
              {error.book_title && (
                <FormFeedback>{error.book_title}</FormFeedback>
              )}
            </div>
            <div>
              <Label htmlFor="class_master">Class</Label>
              <Select
                unstyled
                classNamePrefix="rs"
                isClearable
                options={classMasterOptions}
                value={
                  classMasterOptions.find(
                    (o) => o.value === form.class_master,
                  ) || null
                }
                onChange={(opt) => setField("class_master", opt?.value || "")}
                isLoading={classMasterListLoading}
                menuPortalTarget={document.body}
                menuPosition="fixed"
                menuShouldScrollIntoView={false}
                captureMenuScroll={false}
                menuShouldBlockScroll={false}
                menuPlacement="auto"
                styles={{
                  menuPortal: (base) => ({ ...base, zIndex: 9999 }),
                }}
                components={{ MenuList: ScrollableMenuList }}
                classNames={{
                  control: () =>
                    cn(
                      "rs__control",
                      error.class_master && "border-destructive",
                    ),
                }}
              />
              {error.class_master && (
                <FormFeedback>{error.class_master}</FormFeedback>
              )}
            </div>
            <div>
              <Label htmlFor="subject_master">Subject</Label>
              <Select
                unstyled
                classNamePrefix="rs"
                isClearable
                options={subjectMasterOptions}
                value={
                  subjectMasterOptions.find(
                    (o) => o.value === form.subject_master,
                  ) || null
                }
                onChange={(opt) => setField("subject_master", opt?.value || "")}
                isLoading={subjectMasterListLoading}
                menuPortalTarget={document.body}
                menuPosition="fixed"
                menuShouldScrollIntoView={false}
                captureMenuScroll={false}
                menuShouldBlockScroll={false}
                menuPlacement="auto"
                styles={{
                  menuPortal: (base) => ({ ...base, zIndex: 9999 }),
                }}
                components={{ MenuList: ScrollableMenuList }}
                classNames={{
                  control: () =>
                    cn(
                      "rs__control",
                      error.subject_master && "border-destructive",
                    ),
                }}
              />
              {error.subject_master && (
                <FormFeedback>{error.subject_master}</FormFeedback>
              )}
            </div>
            <div>
              <Label htmlFor="size_master">Size</Label>
              <Select
                unstyled
                classNamePrefix="rs"
                isClearable
                options={sizeMasterOptions}
                value={
                  sizeMasterOptions.find((o) => o.value === form.size_master) ||
                  null
                }
                onChange={(opt) => setField("size_master", opt?.value || "")}
                isLoading={sizeMasterListLoading}
                menuPortalTarget={document.body}
                menuPosition="fixed"
                menuShouldScrollIntoView={false}
                captureMenuScroll={false}
                menuShouldBlockScroll={false}
                menuPlacement="auto"
                styles={{
                  menuPortal: (base) => ({ ...base, zIndex: 9999 }),
                }}
                components={{ MenuList: ScrollableMenuList }}
                classNames={{
                  control: () =>
                    cn(
                      "rs__control",
                      error.size_master && "border-destructive",
                    ),
                }}
              />
              {error.size_master && (
                <FormFeedback>{error.size_master}</FormFeedback>
              )}
            </div>
            <div>
              <Label htmlFor="format_master">Format</Label>
              <Select
                unstyled
                classNamePrefix="rs"
                isClearable
                options={formatMasterOptions}
                value={
                  formatMasterOptions.find(
                    (o) => o.value === form.format_master,
                  ) || null
                }
                onChange={(opt) => setField("format_master", opt?.value || "")}
                isLoading={formatMasterListLoading}
                menuPortalTarget={document.body}
                menuPosition="fixed"
                menuShouldScrollIntoView={false}
                captureMenuScroll={false}
                menuShouldBlockScroll={false}
                menuPlacement="auto"
                styles={{
                  menuPortal: (base) => ({ ...base, zIndex: 9999 }),
                }}
                components={{ MenuList: ScrollableMenuList }}
                classNames={{
                  control: () =>
                    cn(
                      "rs__control",
                      error.format_master && "border-destructive",
                    ),
                }}
              />
              {error.format_master && (
                <FormFeedback>{error.format_master}</FormFeedback>
              )}
            </div>
            <div>
              <Label htmlFor="colour_profile">Colour Profile</Label>
              <Select
                unstyled
                classNamePrefix="rs"
                isClearable
                options={colorProfileOptions}
                value={
                  colorProfileOptions.find(
                    (o) => o.value === form.colour_profile,
                  ) || null
                }
                onChange={(opt) => setField("colour_profile", opt?.value || "")}
                isLoading={colorProfileListLoading}
                menuPortalTarget={document.body}
                menuPosition="fixed"
                menuShouldScrollIntoView={false}
                captureMenuScroll={false}
                menuShouldBlockScroll={false}
                menuPlacement="auto"
                styles={{
                  menuPortal: (base) => ({ ...base, zIndex: 9999 }),
                }}
                components={{ MenuList: ScrollableMenuList }}
                classNames={{
                  control: () =>
                    cn(
                      "rs__control",
                      error.colour_profile && "border-destructive",
                    ),
                }}
              />
              {error.colour_profile && (
                <FormFeedback>{error.colour_profile}</FormFeedback>
              )}
            </div>
            <div>
              <Label htmlFor="binding_master">Binding</Label>
              <Select
                unstyled
                classNamePrefix="rs"
                isClearable
                options={bindingMasterOptions}
                value={
                  bindingMasterOptions.find(
                    (o) => o.value === form.binding_master,
                  ) || null
                }
                onChange={(opt) => setField("binding_master", opt?.value || "")}
                isLoading={bindingMasterListLoading}
                menuPortalTarget={document.body}
                menuPosition="fixed"
                menuShouldScrollIntoView={false}
                captureMenuScroll={false}
                menuShouldBlockScroll={false}
                menuPlacement="auto"
                styles={{
                  menuPortal: (base) => ({ ...base, zIndex: 9999 }),
                }}
                components={{ MenuList: ScrollableMenuList }}
                classNames={{
                  control: () =>
                    cn(
                      "rs__control",
                      error.binding_master && "border-destructive",
                    ),
                }}
              />
              {error.binding_master && (
                <FormFeedback>{error.binding_master}</FormFeedback>
              )}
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

export default AddBookDialog;
