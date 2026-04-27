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
import { createUserApi, updateUserApi } from "@/service/masterService";
import { toast } from "react-toastify";
import { cn, normalizeBackendErrors } from "@/lib/utils";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import FormFeedback from "@/components/custom/FormFeedback";
import { Checkbox } from "@/components/ui/checkbox";
import Select, { components } from "react-select";
import {
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
  Select as ShadcnSelect,
} from "@/components/ui/select";
import { USER_ROLE_OPTION } from "@/lib/constant";
import { searchDepartmentApi } from "@/service/searchService";
const ScrollableMenuList = (props) => (
  <div onWheel={(e) => e.stopPropagation()}>
    <components.MenuList {...props} />
  </div>
);

const emailRegex = /^[\w-.]+@([\w-]+\.)+[\w-]{2,4}$/;
const phoneRegex = /^(?:\+91|0)?[6-9]\d{9}$/;
const AddUserDialog = ({ open, onClose, afterSubmit, data }) => {
  const [loading, setLoading] = useState(false);
  const [departmentOptions, setDepartmentOptions] = useState([]);
  const [departmentOptionsLoading, setDepartmentOptionsLoading] =
    useState(false);
  const [form, setForm] = useState({
    username: "",
    name: "",
    email: "",
    phone_number: "",
    role: "",
    department: "",
    employee_code: "",
    password: "",
    c_password: "",
    is_active: true,
  });
  const [error, setError] = useState({});
  useEffect(() => {
    if (open) {
      handleReset();
      setError({});
      fetchDepartments();
    }
  }, [open]);

  const handleReset = () => {
    setForm({
      username: data?.username || "",
      name: data?.name || "",
      email: data?.email || "",
      phone_number: data?.phone_number || "",
      role: data?.role || "",
      department: data?.department || "",
      employee_code: data?.employee_code || "",
      is_active: data?.is_active || true,
      password: "",
      c_password: "",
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

  const fetchDepartments = () => {
    setDepartmentOptionsLoading(true);
    searchDepartmentApi()
      .then((res) => {
        setDepartmentOptions(res?.data || []);
      })
      .catch((err) => {
        toast.error(
          err?.response?.data?.message ||
            err?.response?.data?.error ||
            "Something went wrong",
        );
      })
      .finally(() => {
        setDepartmentOptionsLoading(false);
      });
  };

  const handleSubmit = () => {
    let err = {};
    if (!form?.username) {
      err.username = "Username is required";
    }
    if (!form?.name) {
      err.name = "Name is required";
    }
    if (!form?.email?.trim()) {
      err.email = "Required Field";
    } else if (!emailRegex.test(form.email.trim())) {
      err.email = "Invalid email format";
    }

    if (!form?.phone_number?.trim()) {
      err.phone_number = "Required Field";
    } else if (!phoneRegex.test(form.phone_number.trim())) {
      err.phone_number = "Invalid number";
    }

    if (!form?.role) {
      err.role = "Role is required";
    }
    if (!form?.department) {
      err.department = "Department is required";
    }
    if (!form?.employee_code) {
      err.employee_code = "Employee Code is required";
    }
    if (!data) {
      if (!form.password) {
        err.password = "Password is required";
      }

      if (!form.c_password) {
        err.c_password = "Please confirm your password";
      } else if (form.password !== form.c_password) {
        err.c_password = "Passwords do not match";
      }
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
    createUserApi(form)
      .then((res) => {
        toast.success("User created successfully");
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
    updateUserApi(data.id, form)
      .then((res) => {
        toast.success("User updated successfully");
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
          <DialogTitle>{data ? "Update User" : "Add User"}</DialogTitle>
        </DialogHeader>
        <ScrollArea className="max-h-[55vh]">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="md:col-span-2">
              <Label htmlFor="name">Name</Label>
              <Input
                id="name"
                placeholder="e.g. John Printer"
                name="name"
                value={form.name}
                onChange={handleFormChange}
                invalid={error.name}
              />
              {error.name && <FormFeedback>{error.name}</FormFeedback>}
            </div>
            <div>
              <Label htmlFor="username">Username</Label>
              <Input
                id="username"
                placeholder="e.g. printer_user"
                name="username"
                value={form.username}
                onChange={handleFormChange}
                invalid={error.username}
              />
              {error.username && <FormFeedback>{error.username}</FormFeedback>}
            </div>
            <div>
              <Label htmlFor="role">Role</Label>
              <ShadcnSelect
                value={form.role}
                onValueChange={(value) => {
                  setForm((prev) => ({ ...prev, role: value }));
                  setError((prev) => ({ ...prev, role: "" }));
                }}
              >
                <SelectTrigger className="w-full">
                  <SelectValue placeholder="Select a role" />
                </SelectTrigger>
                <SelectContent>
                  {USER_ROLE_OPTION?.map((item) => {
                    return (
                      <SelectItem key={item.value} value={item.value}>
                        {item.label}
                      </SelectItem>
                    );
                  })}
                </SelectContent>
              </ShadcnSelect>
              {error.role && <FormFeedback>{error.role}</FormFeedback>}
            </div>
            <div>
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                placeholder="e.g. johnprinter@example.com"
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
                placeholder="e.g. 9876543210"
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
              <Label htmlFor="department">Department</Label>
              <Select
                unstyled
                classNamePrefix="rs"
                isClearable
                options={departmentOptions}
                value={
                  departmentOptions.find((o) => o.value === form.department) ||
                  null
                }
                onChange={(opt) => setField("department", opt?.value || "")}
                isLoading={departmentOptionsLoading}
                menuPortalTarget={document.body}
                menuPosition="fixed"
                menuPlacement="auto"
                styles={{
                  menuPortal: (base) => ({ ...base, zIndex: 9999 }),
                }}
                components={{ MenuList: ScrollableMenuList }}
                classNames={{
                  control: () =>
                    cn("rs__control", error.department && "border-destructive"),
                }}
              />
              {error.department && (
                <FormFeedback>{error.department}</FormFeedback>
              )}
            </div>
            <div>
              <Label htmlFor="employee_code">Employee Code</Label>
              <Input
                id="employee_code"
                placeholder="e.g. EMP-001"
                name="employee_code"
                value={form.employee_code}
                onChange={(e) =>
                  handleFormChange({
                    target: {
                      name: "employee_code",
                      value: e.target.value?.toUpperCase(),
                    },
                  })
                }
                invalid={error.employee_code}
              />
              {error.employee_code && (
                <FormFeedback>{error.employee_code}</FormFeedback>
              )}
            </div>
            {!data && (
              <>
                <div>
                  <Label htmlFor="employee_code">Password</Label>
                  <Input
                    id="password"
                    placeholder="e.g. ********"
                    name="password"
                    type="password"
                    value={form.password}
                    onChange={handleFormChange}
                    invalid={error.password}
                  />
                  {error.password && (
                    <FormFeedback>{error.password}</FormFeedback>
                  )}
                </div>

                <div>
                  <Label htmlFor="employee_code">Confirm Password</Label>
                  <Input
                    id="c_password"
                    placeholder="e.g. ********"
                    name="c_password"
                    type="password"
                    value={form.c_password}
                    onChange={handleFormChange}
                    invalid={error.c_password}
                  />
                  {error.c_password && (
                    <FormFeedback>{error.c_password}</FormFeedback>
                  )}
                </div>
              </>
            )}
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

export default AddUserDialog;
