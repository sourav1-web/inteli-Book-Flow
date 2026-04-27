import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import DeletePrinterAlert from "../component/DeletePrinterAlert";
import AddPrinterDialog from "../component/AddPrinterDialog";
import GlobalPagination from "@/components/custom/Pagination";
import TableSkeleton from "@/components/skeleton/TableSkeleton";
import { Card } from "@/components/ui/card";
import DebounceSmallSearchInput from "@/components/custom/DebounceSearch";
import { Button } from "@/components/ui/button";
import { EllipsisVertical, Plus, SquarePen, Trash, Trash2 } from "lucide-react";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Badge } from "@/components/ui/badge";
import { getPrinterListApi } from "@/service/printerService";

const PrinterList = () => {
  const [loading, setLoading] = useState(false);
  const [data, setData] = useState([]);
  const [total, setTotal] = useState(0);
  const [param, setParam] = useState({
    page: 1,
    page_size: 20,
    query: "",
  });
  const [addDialog, setAddDialog] = useState(false);
  const [deleteAlert, setDeleteAlert] = useState(false);
  const [selectedData, setSelectedData] = useState(null);

  useEffect(() => {
    getData();
  }, [param]);

  const getData = () => {
    setLoading(true);
    getPrinterListApi(param)
      .then((res) => {
        setData(res?.data?.results || []);
        setTotal(res?.data?.count || 0);
      })
      .catch((err) => {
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

  const handleToggleAddDialog = () => {
    if (addDialog) {
      setSelectedData(null);
    }
    setAddDialog(!addDialog);
  };

  const handleAfterAdd = () => {
    handleToggleAddDialog();
    getData();
  };

  const handleToggleDeleteAlert = () => {
    if (deleteAlert) {
      setSelectedData(null);
    }
    setDeleteAlert(!deleteAlert);
  };

  const handleAfterDelete = () => {
    handleToggleDeleteAlert();
    getData();
  };

  const handlePagination = (page) => {
    setParam((prev) => ({ ...prev, page }));
  };

  return (
    <div>
      <Card className="gap-0 p-0">
        <div className="flex flex-col gap-4 p-4 md:flex-row md:items-center md:justify-between">
          <div className="space-y-1">
            <span className="text-xl font-semibold text-primary md:text-2xl">
              Printers
            </span>
            <p className="text-sm text-muted-foreground">
              Manage printers and their associated information.
            </p>
          </div>

          <div className="flex gap-2 items-center">
            <DebounceSmallSearchInput
              handleSearchChange={(searchValue) =>
                setParam((prev) => ({
                  ...prev,
                  page: 1,
                  search: searchValue,
                }))
              }
            />

            <Button onClick={handleToggleAddDialog}>
              <Plus />
              Printer
            </Button>
          </div>
        </div>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Code</TableHead>
              <TableHead>Name</TableHead>
              <TableHead>Contact Person</TableHead>
              <TableHead>Email</TableHead>
              <TableHead>Phone Number</TableHead>
              <TableHead>Address</TableHead>
              <TableHead>Representative</TableHead>
              <TableHead>Status</TableHead>
              <TableHead>Action</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {loading ? (
              <TableRow>
                <TableCell colSpan={9}>
                  <TableSkeleton rows={3} cols={9} />
                </TableCell>
              </TableRow>
            ) : data?.length == 0 ? (
              <TableRow>
                <TableCell colSpan={9}>
                  <div className="my-8 text-center text-muted-foreground">
                    No printers found
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              data?.map((item) => (
                <TableRow key={item.id}>
                  <TableCell className="font-medium">{item?.code}</TableCell>
                  <TableCell>{item?.name}</TableCell>
                  <TableCell>{item?.contact_person}</TableCell>
                  <TableCell>{item.email}</TableCell>
                  <TableCell>{item?.phone_number}</TableCell>
                  <TableCell>{item?.address}</TableCell>
                  <TableCell>
                    {item?.representative_data?.name || "-"}
                  </TableCell>
                  <TableCell>
                    {item?.is_active ? (
                      <Badge className="bg-green-500/10 text-green-500">
                        Active
                      </Badge>
                    ) : (
                      <Badge className="bg-destructive/20 text-destructive">
                        Inactive
                      </Badge>
                    )}
                  </TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button size="icon" variant="ghost">
                          <EllipsisVertical className="w-4 h-4" />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent>
                        <DropdownMenuItem
                          onClick={() => {
                            setSelectedData(item);
                            setAddDialog(true);
                          }}
                        >
                          <SquarePen className="w-4 h-4 mr-2" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => {
                            setSelectedData(item);
                            setDeleteAlert(true);
                          }}
                          className="text-destructive focus:text-destructive"
                        >
                          <Trash2 className="w-4 h-4 mr-2" />
                          Delete
                        </DropdownMenuItem>
                      </DropdownMenuContent>
                    </DropdownMenu>
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>

        {!loading && data?.length > 0 && (
          <div className="flex items-center justify-end gap-2 border-t p-4">
            <GlobalPagination
              total={total}
              pageSize={param.page_size}
              currentPage={param.page}
              onPageChange={handlePagination}
            />
          </div>
        )}
      </Card>

      <AddPrinterDialog
        open={addDialog}
        onClose={handleToggleAddDialog}
        afterSubmit={handleAfterAdd}
        data={selectedData}
      />
      <DeletePrinterAlert
        open={deleteAlert}
        onClose={handleToggleDeleteAlert}
        afterSubmit={handleAfterDelete}
        data={selectedData}
      />
    </div>
  );
};

export default PrinterList;
