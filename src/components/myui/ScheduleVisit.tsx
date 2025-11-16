import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { bookingTimePeriod, user } from "@/constant/constant";
import scheduleVisitSchema, {
  ScheduleVisitSchemaProps,
} from "@/lib/userSchemas/scheduleVisitSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  Dialog,
  DialogDescription,
  DialogTitle,
  DialogTrigger,
} from "@radix-ui/react-dialog";
import { useEffect, useState } from "react";
import DatePicker from "react-datepicker";
import { Controller, useForm } from "react-hook-form";
import { BiCalendar } from "react-icons/bi";
import { toast } from "react-toastify";
import { Button } from "../ui/button";
import { DialogContent } from "../ui/dialog";
import { Input } from "../ui/input";
import { time } from "console";

// type TimeAndDateProps = {
//   time: string;
//   date: date
// };
interface TimeAndDateProps {
  time: string[];
  date: string;
}

function ScheduleVisit() {
  const [isOpen, setIsOpen] = useState(false);
  const [bookings, setBookings] = useState<TimeAndDateProps[]>([]);
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
    control,
  } = useForm({
    resolver: zodResolver(scheduleVisitSchema),
    defaultValues: {
      scheduleDate: new Date(),
    },
  });
  useEffect(() => {
    const locallyStoreBookings = localStorage.getItem("bookings");
    if (locallyStoreBookings) setBookings(JSON.parse(locallyStoreBookings));
  }, []);
  const excludeDates = bookings.filter((el) =>
    bookingTimePeriod.every((time) => {
      return el.time.includes(time);
    })
  );
  console.log(bookings);
  //  -----------------------------------------handle form submission------------------------------------------
  const submitForm = async (formData: ScheduleVisitSchemaProps) => {
    const bookingDateAndTime = {
      userName: user.name,
      userEmail: user.emailAddress,
      date: formData.scheduleDate.toISOString(),
      time: formData.scheduleTime,
      contactNumber: formData.contactNumber,
      message: formData.specialMessage,
    };
    //-------------------send the data to backend or database-------------------
    // await fetch("/api/data/propertyId/booking", {
    //   method: "POST",
    //   body: JSON.stringify(bookingDateAndTime),
    // });

    // this code is to store the date and time to localstorege so that i can calculate which date should be exclude for this property
    const newDate = formData.scheduleDate.toISOString().split("T")[0];
    const newTime = formData.scheduleTime;
    const existing = bookings.find((el) => el.date === newDate);
    let updateBookings;
    if (existing) {
      updateBookings = bookings.map((el) =>
        el.date === newDate ? { ...el, time: [...el.time, newTime] } : el
      );
    } else {
      updateBookings = [...bookings, { time: [newTime], date: newDate }];
    }
    localStorage.setItem("bookings", JSON.stringify(updateBookings));

    setIsOpen(false);
    toast.success(
      "The owner is received your request. He/She will get back to you as soon as possible. Thank you!"
    );
    reset();
  };
  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger className="flex items-center justify-center gap-2 capitalize border border-black/30 rounded-md h-9 cursor-pointer hover:bg-real-estate-accent  ">
        <BiCalendar className="text-xl" />
        schedule visit
      </DialogTrigger>
      <DialogContent className="mt-12">
        <DialogTitle className="text-2xl font-semibold">
          Schedule your visit
        </DialogTitle>
        <DialogDescription>
          {" "}
          Select your preferred data and time.{" "}
        </DialogDescription>
        <form
          className="flex flex-col gap-3 max-w-[500px]"
          onSubmit={handleSubmit(submitForm)}
        >
          <div className=" flex flex-col gap-1 w-full">
            <label className="capitalize">preferred date</label>
            {/* --------------------- we cann't use DatePicker directly with react-hook-form. If we want to use DatePicker with ract-hook-form we need to use Controller and control function of react-hook-form ------------------------------- */}
            <Controller
              control={control}
              name="scheduleDate"
              render={({ field }) => (
                <DatePicker
                  selected={field.value}
                  onChange={(date) => {
                    if (date) {
                      const fixed = new Date(date);
                      fixed.setHours(12, 0, 0, 0);
                      field.onChange(fixed);
                    }
                  }}
                  minDate={new Date()}
                  className="w-full rounded-md p-2 px-3 h-[36px] text-sm border border-black/30 focus-within:border-2 focus-within:border-chart-2"
                />
              )}
            />
          </div>
          <div className="flex flex-col gap-1 w-full">
            <label className="capitalize">Preferred time</label>
            <Controller
              control={control}
              name="scheduleTime"
              render={({ field }) => (
                <Select
                  value={field.value}
                  onValueChange={(value) => field.onChange(value)}
                >
                  <SelectTrigger
                    className={`w-full  border-2 focus-within:border-chart-2 ${
                      errors.scheduleTime?.message
                        ? " border-red-500"
                        : "border-black/30"
                    }`}
                  >
                    <SelectValue placeholder="select time" />
                  </SelectTrigger>
                  <SelectContent className="p-3">
                    {bookingTimePeriod.map((time) => (
                      <SelectItem
                        value={time}
                        key={time}
                        className="focus:bg-real-estate-accent"
                        // disabled={bookingTime.includes(time)}
                      >
                        {time}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              )}
            />
            {}
            {errors.scheduleTime && (
              <span className="text-red-600 text-[13px] ">
                {" "}
                {errors?.scheduleTime.message}{" "}
              </span>
            )}
          </div>
          <div className="flex flex-col gap-1 w-full">
            <label className="capitalize">contact Number</label>
            <Input
              type="text"
              {...register("contactNumber")}
              placeholder="Enter your contact number"
              className={`border-2   ${
                errors.contactNumber?.message
                  ? "border-red-500"
                  : "border-black/30 focus-within:border-chart-2"
              }`}
            />

            {errors.contactNumber && (
              <span className="text-red-600 text-[13px] ">
                {" "}
                {errors?.contactNumber.message}{" "}
              </span>
            )}
          </div>
          <div className="flex flex-col gap-1 w-full">
            <label>Special Requirements ( Optional )</label>
            <textarea
              placeholder="I am interested to visit a property..."
              rows={5}
              // className="w-full"
              className="max-h-30 min-h-30 w-full border-black/30 scrollbar-none p-3 rounded-md border focus:border-[3px] focus-within:border-2 focus-within:border-chart-2"
              {...register("specialMessage")}
            />
          </div>
          <div className="flex items-center justify-end">
            <Button
              type="submit"
              className="bg-chart-2 cursor-pointer hover:bg-chart-2/80"
            >
              Send a request
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default ScheduleVisit;
