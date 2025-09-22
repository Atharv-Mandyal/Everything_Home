
'use client';

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import { useAppContext } from '@/context/app-context';
import { Button } from '../ui/button';
import { Plus, Trash2 } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
  DialogFooter,
  DialogClose,
} from '../ui/dialog';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '../ui/form';
import { Input } from '../ui/input';
import { Popover, PopoverContent, PopoverTrigger } from '../ui/popover';
import { CalendarIcon } from 'lucide-react';
import { cn } from '@/lib/utils';
import { format } from 'date-fns';
import { Calendar } from '../ui/calendar';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/select';
import { serviceAlertOptions } from '@/lib/data';
import { useState, useEffect } from 'react';
import type { Reminder, ServiceAlert } from '@/lib/types';
import { Checkbox } from '../ui/checkbox';

const reminderSchema = z.object({
  title: z.string().min(3, 'Title must be at least 3 characters'),
  date: z.date({ required_error: 'A date is required.' }),
});

function AddReminderForm({ setOpen }: { setOpen: (open: boolean) => void }) {
  const { addReminder } = useAppContext();
  const form = useForm<z.infer<typeof reminderSchema>>({
    resolver: zodResolver(reminderSchema),
    defaultValues: {
      title: "",
    }
  });

  function onSubmit(values: z.infer<typeof reminderSchema>) {
    addReminder(values);
    setOpen(false);
    form.reset();
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="title"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Title</FormLabel>
              <FormControl>
                <Input placeholder="e.g., Water the plants" {...field} />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="date"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Date</FormLabel>
              <Popover>
                <PopoverTrigger asChild>
                  <FormControl>
                    <Button
                      variant={'outline'}
                      className={cn(
                        'w-full pl-3 text-left font-normal',
                        !field.value && 'text-muted-foreground'
                      )}
                    >
                      {field.value ? (
                        format(field.value, 'PPP')
                      ) : (
                        <span>Pick a date</span>
                      )}
                      <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                    </Button>
                  </FormControl>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={field.value}
                    onSelect={(date) => {
                      field.onChange(date);
                    }}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
              <FormMessage />
            </FormItem>
          )}
        />
        <DialogFooter>
          <DialogClose asChild>
            <Button type="button" variant="secondary">Cancel</Button>
          </DialogClose>
          <Button type="submit">Add Reminder</Button>
        </DialogFooter>
      </form>
    </Form>
  );
}

const alertSchema = z.object({
  service: z.string({ required_error: 'Please select a service.' }),
  date: z.date({ required_error: 'A date is required.' }),
});

function AddServiceAlertForm({ setOpen }: { setOpen: (open: boolean) => void }) {
  const { addServiceAlert } = useAppContext();
  const form = useForm<z.infer<typeof alertSchema>>({
    resolver: zodResolver(alertSchema),
  });

  function onSubmit(values: z.infer<typeof alertSchema>) {
    const selectedOption = serviceAlertOptions.find(opt => opt.value === values.service);
    if(selectedOption){
        addServiceAlert({ service: selectedOption.label, category: selectedOption.category, date: values.date });
        setOpen(false);
        form.reset();
    }
  }

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-4">
        <FormField
          control={form.control}
          name="service"
          render={({ field }) => (
            <FormItem>
              <FormLabel>Service</FormLabel>
              <Select onValueChange={field.onChange} defaultValue={field.value}>
                <FormControl>
                  <SelectTrigger>
                    <SelectValue placeholder="Select a service" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {serviceAlertOptions.map(opt => (
                    <SelectItem key={opt.value} value={opt.value}>
                      <div className="flex items-center">
                        <opt.icon className="mr-2 h-4 w-4 text-muted-foreground" />
                        {opt.label}
                      </div>
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        <FormField
          control={form.control}
          name="date"
          render={({ field }) => (
            <FormItem className="flex flex-col">
              <FormLabel>Date</FormLabel>
              <Popover>
                <PopoverTrigger asChild>
                  <FormControl>
                    <Button
                      variant={'outline'}
                      className={cn(
                        'w-full pl-3 text-left font-normal',
                        !field.value && 'text-muted-foreground'
                      )}
                    >
                      {field.value ? (
                        format(field.value, 'PPP')
                      ) : (
                        <span>Pick a date</span>
                      )}
                      <CalendarIcon className="ml-auto h-4 w-4 opacity-50" />
                    </Button>
                  </FormControl>
                </PopoverTrigger>
                <PopoverContent className="w-auto p-0" align="start">
                  <Calendar
                    mode="single"
                    selected={field.value}
                    onSelect={field.onChange}
                    initialFocus
                  />
                </PopoverContent>
              </Popover>
              <FormMessage />
            </FormItem>
          )}
        />
        <DialogFooter>
           <DialogClose asChild>
            <Button type="button" variant="secondary">Cancel</Button>
          </DialogClose>
          <Button type="submit">Add Alert</Button>
        </DialogFooter>
      </form>
    </Form>
  );
}

const TaskItem = ({ item, onToggle, onDelete }: { item: Reminder | ServiceAlert, onToggle: (id: string) => void, onDelete: (id: string) => void }) => {
    const isReminder = 'title' in item;
    const title = isReminder ? item.title : item.service;
    const Icon = !isReminder ? serviceAlertOptions.find(opt => opt.label === item.service)?.icon : null;
    const [isMounted, setIsMounted] = useState(false);

    useEffect(() => {
        setIsMounted(true);
    }, []);
  
    return (
      <div className="flex items-center space-x-4 p-3 hover:bg-secondary/50 rounded-lg transition-colors">
        <Checkbox id={`task-${item.id}`} checked={item.completed} onCheckedChange={() => onToggle(item.id)} />
        <div className="flex-1">
          <label
            htmlFor={`task-${item.id}`}
            className={cn("font-medium leading-none", item.completed && "line-through text-muted-foreground")}
          >
            {title}
          </label>
          <div className="flex items-center text-sm text-muted-foreground">
            {Icon && <Icon className="mr-1.5 h-3.5 w-3.5" />}
            {isMounted ? <span>{format(item.date, 'PPP')}</span> : null}
          </div>
        </div>
        <Button variant="ghost" size="icon" className="h-8 w-8" onClick={() => onDelete(item.id)}>
          <Trash2 className="h-4 w-4 text-destructive" />
        </Button>
      </div>
    );
  };

export default function TaskManager() {
  const { reminders, serviceAlerts, toggleReminder, deleteReminder, toggleServiceAlert, deleteServiceAlert } = useAppContext();
  const [reminderFormOpen, setReminderFormOpen] = useState(false);
  const [alertFormOpen, setAlertFormOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);

  useEffect(() => {
    setIsMounted(true);
  }, []);

  return (
    <section id="tasks">
      <div className="text-center mb-12">
        <h2 className="font-headline text-3xl md:text-4xl font-bold tracking-tight">Stay Organized, Automatically</h2>
        <p className="mt-3 max-w-2xl mx-auto text-lg text-muted-foreground">
            Manage your household reminders and service alerts all in one place.
        </p>
      </div>
      <Card className="shadow-lg">
        <Tabs defaultValue="reminders" className="w-full">
          <CardHeader>
            <TabsList className="grid w-full grid-cols-2">
              <TabsTrigger value="reminders">Reminders</TabsTrigger>
              <TabsTrigger value="service-alerts">Service Alerts</TabsTrigger>
            </TabsList>
          </CardHeader>
          <CardContent>
            <TabsContent value="reminders">
              <div className="flex justify-between items-center mb-4">
                <h3 className="font-semibold">Upcoming Reminders</h3>
                <Dialog open={reminderFormOpen} onOpenChange={setReminderFormOpen}>
                  <DialogTrigger asChild>
                    <Button>
                      <Plus className="mr-2 h-4 w-4" /> Add Reminder
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                      <DialogTitle>Add a new reminder</DialogTitle>
                    </DialogHeader>
                    <AddReminderForm setOpen={setReminderFormOpen} />
                  </DialogContent>
                </Dialog>
              </div>
              <div className="space-y-2">
                {isMounted && reminders.length > 0 ? (
                  reminders.sort((a,b) => a.date.getTime() - b.date.getTime()).map(item => <TaskItem key={item.id} item={item} onToggle={toggleReminder} onDelete={deleteReminder} />)
                ) : (
                   isMounted && <p className="text-muted-foreground text-center py-8">No reminders yet.</p>
                )}
                {!isMounted && <div className="text-muted-foreground text-center py-8">Loading...</div>}
              </div>
            </TabsContent>
            <TabsContent value="service-alerts">
            <div className="flex justify-between items-center mb-4">
                <h3 className="font-semibold">Upcoming Service Alerts</h3>
                <Dialog open={alertFormOpen} onOpenChange={setAlertFormOpen}>
                  <DialogTrigger asChild>
                    <Button>
                      <Plus className="mr-2 h-4 w-4" /> Add Alert
                    </Button>
                  </DialogTrigger>
                  <DialogContent className="sm:max-w-[425px]">
                    <DialogHeader>
                      <DialogTitle>Add a new service alert</DialogTitle>
                    </DialogHeader>
                    <AddServiceAlertForm setOpen={setAlertFormOpen} />
                  </DialogContent>
                </Dialog>
              </div>
              <div className="space-y-2">
                {isMounted && serviceAlerts.length > 0 ? (
                  serviceAlerts.sort((a,b) => a.date.getTime() - b.date.getTime()).map(item => <TaskItem key={item.id} item={item} onToggle={toggleServiceAlert} onDelete={deleteServiceAlert} />)
                ) : (
                  isMounted && <p className="text-muted-foreground text-center py-8">No service alerts yet.</p>
                )}
                {!isMounted && <div className="text-muted-foreground text-center py-8">Loading...</div>}
              </div>
            </TabsContent>
          </CardContent>
        </Tabs>
      </Card>
    </section>
  );
}
