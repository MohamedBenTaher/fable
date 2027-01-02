"use client";

import { useState, useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { User, MapPin, FileText, CheckCircle, Loader2 } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from "@/components/ui/form";
import { useToast } from "@/components/ui/use-toast";
import { getCurrentUserAction } from "@/lib/session-actions";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Progress } from "@/components/ui/progress";
import { Skeleton } from "@/components/ui/skeleton";
import Link from "next/link";

const profileSchema = z.object({
  displayName: z.string().min(2, "Name must be at least 2 characters"),
  country: z.string().optional(),
  bio: z.string().max(500, "Bio must be less than 500 characters").optional(),
});

type ProfileFormData = z.infer<typeof profileSchema>;

interface User {
  id: number;
  email: string;
  userType?: string;
}

interface Profile {
  displayName?: string;
  country?: string;
  bio?: string;
  image?: string;
}

interface AccountStats {
  documentsUploaded: number;
  conversations: number;
}

export default function ProfilePage() {
  const [user, setUser] = useState<User | null>(null);
  const [profile, setProfile] = useState<Profile | null>(null);
  const [stats, setStats] = useState<AccountStats | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);
  const [profileCompletion, setProfileCompletion] = useState(0);

  const { toast } = useToast();

  const form = useForm<ProfileFormData>({
    resolver: zodResolver(profileSchema),
    defaultValues: {
      displayName: "",
      country: "",
      bio: "",
    },
  });

  useEffect(() => {
    const subscription = form.watch((value) => {
      let completed = 0;
      const total = 3;

      if (value.displayName?.trim()) completed++;
      if (value.country?.trim()) completed++;
      if (value.bio?.trim()) completed++;

      setProfileCompletion((completed / total) * 100);
    });

    return () => subscription.unsubscribe();
  }, [form]);

  useEffect(() => {
    const fetchUserAndProfile = async () => {
      try {
        const userData = await getCurrentUserAction();
        if (userData) {
          setUser(userData as User);

          const [profileResponse, statsResponse] = await Promise.all([
            fetch(`/api/profile/${userData.id}`),
            fetch("/api/account/stats"),
          ]);

          if (profileResponse.ok) {
            const profileData: Profile = await profileResponse.json();
            setProfile(profileData);
            form.reset({
              displayName: profileData.displayName || "",
              country: profileData.country || "",
              bio: profileData.bio || "",
            });
          }

          if (statsResponse.ok) {
            const statsData = (await statsResponse.json()) as AccountStats;
            setStats(statsData);
          }
        }
      } catch (error) {
        console.error("Error fetching user data:", error);
        toast({
          title: "Error",
          description: "Failed to load profile data",
          variant: "destructive",
        });
      } finally {
        setIsLoading(false);
      }
    };

    fetchUserAndProfile();
  }, [form, toast]);

  const onSubmit = async (data: ProfileFormData) => {
    if (!user) return;

    setIsSaving(true);
    try {
      const response = await fetch(`/api/profile/${user.id}`, {
        method: profile ? "PUT" : "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(data),
      });

      if (!response.ok) {
        throw new Error("Failed to save profile");
      }

      const updatedProfile = await response.json();
      setProfile(updatedProfile);

      toast({
        title: "Success",
        description: "Profile updated successfully",
      });
    } catch (error) {
      console.error("Error saving profile:", error);
      toast({
        title: "Error",
        description: "Failed to save profile",
        variant: "destructive",
      });
    } finally {
      setIsSaving(false);
    }
  };

  const getUserInitials = (email: string) => {
    return email ? email.charAt(0).toUpperCase() : "U";
  };

  if (isLoading) {
    return (
      <div className="min-h-screen bg-background">
        <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
          <div className="mb-8 space-y-3 text-center">
            <Skeleton className="mx-auto h-10 w-48" />
            <Skeleton className="mx-auto h-5 w-72" />
          </div>
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
            <Skeleton className="h-[32rem] lg:col-span-2" />
            <div className="space-y-6">
              <Skeleton className="h-56" />
              <Skeleton className="h-40" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-background">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="mb-8 text-center">
          <h1 className="text-4xl font-semibold tracking-tight text-foreground">
            Your Profile
          </h1>
          <p className="mt-2 text-lg text-muted-foreground">
            Manage your account settings and preferences
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <Card className="shadow-raised">
              <CardHeader className="pb-4">
                <div className="flex items-start justify-between">
                  <div className="flex items-center space-x-4">
                    <Avatar className="h-20 w-20 ring-4 ring-background">
                      <AvatarImage
                        src={profile?.image || ""}
                        alt={user?.email || ""}
                      />
                      <AvatarFallback className="bg-primary text-2xl font-semibold text-primary-foreground">
                        {user?.email ? getUserInitials(user.email) : "U"}
                      </AvatarFallback>
                    </Avatar>
                    <div className="space-y-1">
                      <h2 className="text-2xl font-semibold text-foreground">
                        {profile?.displayName || "Complete your profile"}
                      </h2>
                      <p className="text-muted-foreground">{user?.email}</p>
                      <div className="flex items-center space-x-2">
                        <span className="text-sm text-muted-foreground">
                          Profile completion:
                        </span>
                        <span className="text-sm font-medium tabular-nums text-foreground">
                          {Math.round(profileCompletion)}%
                        </span>
                      </div>
                    </div>
                  </div>
                </div>

                <div className="mt-4">
                  <Progress
                    value={profileCompletion}
                    className="h-2"
                    indicatorColor="bg-primary"
                  />
                </div>
              </CardHeader>

              <CardContent>
                <Form {...form}>
                  <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="space-y-6"
                  >
                    <FormField
                      control={form.control}
                      name="displayName"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center space-x-2 font-medium text-foreground">
                            <User className="h-4 w-4 text-foreground" />
                            <span>Display Name *</span>
                          </FormLabel>
                          <FormControl>
                            <Input
                              {...field}
                              placeholder="Enter your display name"
                              className="h-12"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="country"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center space-x-2 font-medium text-foreground">
                            <MapPin className="h-4 w-4 text-foreground" />
                            <span>Country</span>
                          </FormLabel>
                          <FormControl>
                            <Input
                              {...field}
                              placeholder="Enter your country"
                              className="h-12"
                            />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />

                    <FormField
                      control={form.control}
                      name="bio"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel className="flex items-center space-x-2 font-medium text-foreground">
                            <FileText className="h-4 w-4 text-foreground" />
                            <span>Bio</span>
                          </FormLabel>
                          <FormControl>
                            <Textarea
                              {...field}
                              placeholder="Tell us about yourself..."
                              className="min-h-[120px] resize-none"
                              maxLength={500}
                            />
                          </FormControl>
                          <div className="flex items-center justify-between">
                            <FormMessage />
                            <span className="text-sm tabular-nums text-muted-foreground">
                              {form.watch("bio")?.length || 0}/500
                            </span>
                          </div>
                        </FormItem>
                      )}
                    />

                    <div className="flex justify-end space-x-3 pt-4">
                      <Button
                        type="button"
                        variant="outline"
                        onClick={() => window.history.back()}
                        className="px-6"
                      >
                        Cancel
                      </Button>
                      <Button
                        type="submit"
                        disabled={isSaving}
                        className="px-6"
                      >
                        {isSaving ? (
                          <div className="flex items-center space-x-2">
                            <Loader2 className="h-4 w-4 animate-spin motion-reduce:animate-none" />
                            <span>Saving...</span>
                          </div>
                        ) : (
                          <div className="flex items-center space-x-2">
                            <CheckCircle className="h-4 w-4" />
                            <span>Save Profile</span>
                          </div>
                        )}
                      </Button>
                    </div>
                  </form>
                </Form>
              </CardContent>
            </Card>
          </div>

          <div className="space-y-6">
            <Card className="shadow-raised">
              <CardHeader>
                <CardTitle>Account Type</CardTitle>
              </CardHeader>
              <CardContent className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Current Plan:</span>
                  <Badge variant="secondary">Free</Badge>
                </div>
                <p className="text-sm text-muted-foreground">
                  Paid plans are unfinished. The working path is upload a PDF
                  and chat with that file.
                </p>
                <Button asChild variant="outline" className="w-full">
                  <Link href="/pricing">See the current plan</Link>
                </Button>
              </CardContent>
            </Card>

            <Card className="shadow-raised">
              <CardHeader>
                <CardTitle className="text-lg">Quick Stats</CardTitle>
              </CardHeader>
              <CardContent className="space-y-3">
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Documents uploaded:</span>
                  <Badge variant="outline" className="tabular-nums">
                    {stats?.documentsUploaded ?? "–"}
                  </Badge>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-muted-foreground">Conversations:</span>
                  <Badge variant="outline" className="tabular-nums">
                    {stats?.conversations ?? "–"}
                  </Badge>
                </div>
              </CardContent>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
