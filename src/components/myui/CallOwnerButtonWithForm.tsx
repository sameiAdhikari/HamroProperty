import { Button } from "../ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { user } from "@/constant/constant";
import contactUserSchema, {
  contactUserSchemaProps,
} from "@/lib/userSchemas/userSchema";
import { zodResolver } from "@hookform/resolvers/zod";
import { Phone } from "lucide-react";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { FaPray } from "react-icons/fa";
import { toast } from "react-toastify";
function CallOwnerButtonWithForm() {
  const [isOpen, setIsOpen] = useState(false);
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm<contactUserSchemaProps>({
    resolver: zodResolver(contactUserSchema),
  });

  const handleSubmitForm = (formdata: contactUserSchemaProps) => {
    //  ---------------------- perform an action to sent a data to a server----------------------------
    reset();
    toast.success(
      "your message is send to a owner. The owner will get back to you as soon as possible. thank you"
    );
    setIsOpen(false);
  };
  return (
    <Dialog open={isOpen} onOpenChange={setIsOpen}>
      <DialogTrigger className="flex items-center justify-center gap-2 capitalize w-full h-10 rounded-md cursor-pointer bg-chart-2 text-white">
        <Phone className="w-5 h-5 " /> call owner
      </DialogTrigger>
      <DialogContent className="mt-13 lg:max-w-[500px] text-black">
        <DialogHeader>
          <DialogTitle>Contact The Property Owner</DialogTitle>
          <DialogDescription>
            Fill out the form below and owner will get back to you.
          </DialogDescription>
        </DialogHeader>
        <form
          onSubmit={handleSubmit(handleSubmitForm)}
          className="flex flex-col items-start gap-3 w-full"
        >
          <div className="flex flex-col w-full">
            <label
              htmlFor="name"
              className="capitalize font-[500] text-[17px] text-black "
            >
              name
            </label>
            <Input
              id="name"
              defaultValue={user.name}
              placeholder="Enter your name"
              className={`min-w-full border-black/30 h-10 focus:border-2 ${
                errors?.name?.message
                  ? "focus:border-red-500"
                  : "focus:border-chart-2"
              } `}
              {...register("name")}
            />
            {errors.name && (
              <span className="text-red-600 text-[13px] mt-1">
                {" "}
                {errors?.name.message}{" "}
              </span>
            )}
          </div>
          <div className="flex flex-col w-full">
            <label
              htmlFor="emailAddress"
              className="capitalize font-[500] text-[17px] text-black "
            >
              email address
            </label>
            <Input
              id="emailAddress"
              defaultValue={user.emailAddress}
              placeholder="Enter your email address"
              className={`min-w-full border-black/30 h-10 focus:border-2 ${
                errors?.emailAddress?.message
                  ? "focus:border-red-500"
                  : "focus:border-chart-2"
              } `}
              {...register("emailAddress")}
            />
            {errors.emailAddress && (
              <span className="text-red-600 text-[13px] mt-1">
                {" "}
                {errors?.emailAddress.message}{" "}
              </span>
            )}
          </div>
          <div className="flex flex-col w-full">
            <label
              htmlFor="phoneNumber"
              className="capitalize font-[500] text-[17px] text-black "
            >
              Contact number
            </label>
            <Input
              id="phoneNumber"
              placeholder="Enter your contact number"
              // className="w-full h-10 focus:border-2 focus:border-chart-2  "
              className={`min-w-full border-black/30  h-10 focus:border-2 ${
                errors?.phoneNumber?.message
                  ? "focus:border-red-500"
                  : "focus:border-chart-2"
              } `}
              {...register("phoneNumber")}
            />
            {errors.phoneNumber && (
              <span className="text-red-600 text-[13px] mt-1">
                {" "}
                {errors?.phoneNumber.message}{" "}
              </span>
            )}
          </div>
          <div className="flex flex-col items-start justify-start w-full">
            <label
              htmlFor="message"
              className="capitalize font-[500] text-[17px] text-black "
            >
              message
            </label>
            <textarea
              placeholder="I am interested on this property..."
              id="message"
              // cols={3}
              rows={4}
              className={` max-h-30 min-h-30 w-full border-black/30 scrollbar-none p-3 border focus:border-[3px] ${
                errors?.message?.message
                  ? "focus:border-red-500 border-red-500"
                  : " focus:border-chart-2"
              } rounded-md`}
              {...register("message")}
            />
            {errors.message && (
              <span className="text-red-600 text-[13px] mt-1">
                {errors?.message.message}{" "}
              </span>
            )}
            {/* <span
                        className={`text-red-600 text-[13px] mt-1 ${
                          errors.message?.message ? "visible" : "invisible"
                        }`}
                      >
                        {errors?.message?.message}
                      </span> */}
          </div>
          <div className="w-full">
            <Button
              variant={"default"}
              type="submit"
              className="w-full text-lg capitalize bg-chart-2 hover:bg-chart-2/90 cursor-pointer transition-all duration-300"
            >
              {" "}
              submit
            </Button>
          </div>
        </form>
      </DialogContent>
    </Dialog>
  );
}

export default CallOwnerButtonWithForm;
