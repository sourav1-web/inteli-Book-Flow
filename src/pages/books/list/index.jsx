import { getBookListApi } from "@/service/masterService";
import React, { useEffect, useState } from "react";
import { toast } from "react-toastify";
import DeleteBookAlert from "../component/DeleteBookAlert";
import AddBookDialog from "../component/AddBookDialog";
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

const BookList = () => {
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
    getBookListApi(param)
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
              Books
            </span>
            <p className="text-sm text-muted-foreground">
              Manage books and their associated information.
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
              Book
            </Button>
          </div>
        </div>

        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Session</TableHead>
              <TableHead>Book Title</TableHead>
              <TableHead>Class</TableHead>
              <TableHead>Subject</TableHead>
              <TableHead>Size</TableHead>
              <TableHead>Format</TableHead>
              <TableHead>Colour Profile</TableHead>
              <TableHead>Binding</TableHead>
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
                    No books found
                  </div>
                </TableCell>
              </TableRow>
            ) : (
              data?.map((item) => (
                <TableRow key={item.id}>
                  <TableCell>{item?.session_name|| "-"}</TableCell>
                  <TableCell>{item?.book_title_name || "-"}</TableCell>
                  <TableCell>{item?.class_master_name || "-"}</TableCell>
                  <TableCell>{item?.subject_master_name || "-"}</TableCell>
                  <TableCell>{item?.size_master_name || "-"}</TableCell>
                  <TableCell>{item?.format_master_name || "-"}</TableCell>
                  <TableCell>{item?.colour_profile_name || "-"}</TableCell>
                  <TableCell>{item?.binding_master_name || "-"}</TableCell>
                  <TableCell>
                    <DropdownMenu>
                      <DropdownMenuTrigger asChild>
                        <Button variant="ghost" size="icon">
                          <EllipsisVertical />
                        </Button>
                      </DropdownMenuTrigger>
                      <DropdownMenuContent align="end" className="w-28">
                        <DropdownMenuItem
                          onClick={() => {
                            setSelectedData(item);
                            handleToggleAddDialog();
                          }}
                        >
                          <SquarePen className="h-3! w-3! text-muted-foreground" />
                          Edit
                        </DropdownMenuItem>
                        <DropdownMenuItem
                          onClick={() => {
                            setSelectedData(item);
                            handleToggleDeleteAlert();
                          }}
                          className="cursor-pointer data-highlighted:bg-destructive/10 data-highlighted:text-destructive"
                        >
                          <Trash2 className="h-3! w-3! text-red-600" />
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
          <GlobalPagination
            currentPage={Number(param.page)}
            recordsPage={Number(param.page_size)}
            dataLength={total}
            handlePagination={handlePagination}
            className="border-t p-4"
          />
        )}
      </Card>

      <AddBookDialog
        open={addDialog}
        onClose={handleToggleAddDialog}
        afterSubmit={handleAfterAdd}
        data={selectedData}
      />

      <DeleteBookAlert
        open={deleteAlert}
        onClose={handleToggleDeleteAlert}
        data={selectedData}
        afterSubmit={handleAfterDelete}
      />
    </div>
  );
};

export default BookList;