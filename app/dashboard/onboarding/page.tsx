"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select"
import { Textarea } from "@/components/ui/textarea"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Building2,
  Upload,
  CheckCircle2,
  Clock,
  XCircle,
  AlertTriangle,
  Plus,
  FileText,
  Eye,
  ChevronRight,
  ArrowLeft,
  ArrowRight,
} from "lucide-react"

// Mock data for pending applications
const pendingApplications = [
  {
    id: "APP-001",
    companyName: "TechCorp Kenya Ltd",
    contactPerson: "Jane Mwangi",
    submittedDate: "2026-04-12",
    status: "pending_review",
    assignedMaker: "John Doe",
  },
  {
    id: "APP-002",
    companyName: "Green Energy Solutions",
    contactPerson: "Peter Ochieng",
    submittedDate: "2026-04-11",
    status: "checker_review",
    assignedChecker: "Mary Smith",
  },
  {
    id: "APP-003",
    companyName: "Nairobi Logistics",
    contactPerson: "Grace Wambui",
    submittedDate: "2026-04-10",
    status: "escalated",
    escalationReason: "Director has adverse credit listing",
  },
]

const sectors = [
  "Banking & Finance",
  "Telecommunications",
  "Manufacturing",
  "Healthcare",
  "Education",
  "Technology",
  "Retail",
  "Transportation",
  "Agriculture",
  "Energy",
  "Real Estate",
  "Other",
]

const statusConfig: Record<string, { label: string; color: string; icon: React.ElementType }> = {
  pending_review: { label: "Pending Review", color: "bg-secondary/30 text-secondary-foreground", icon: Clock },
  checker_review: { label: "Checker Review", color: "bg-primary/10 text-primary", icon: Eye },
  approved: { label: "Approved", color: "bg-green-100 text-green-700", icon: CheckCircle2 },
  rejected: { label: "Rejected", color: "bg-destructive/10 text-destructive", icon: XCircle },
  escalated: { label: "Escalated", color: "bg-orange-100 text-orange-700", icon: AlertTriangle },
}

export default function OnboardingPage() {
  const [activeTab, setActiveTab] = useState("new")
  const [step, setStep] = useState(1)
  const [formData, setFormData] = useState({
    companyName: "",
    contactEmail: "",
    contactPerson: "",
    contactPhone: "",
    headOfficeLocation: "",
    sector: "",
    payrollDates: "",
    cr12File: null as File | null,
    kraPinFile: null as File | null,
    directorIdFiles: [] as File[],
  })

  const totalSteps = 4

  const handleInputChange = (field: string, value: string) => {
    setFormData((prev) => ({ ...prev, [field]: value }))
  }

  const handleFileChange = (field: string, files: FileList | null) => {
    if (!files) return
    if (field === "directorIdFiles") {
      setFormData((prev) => ({
        ...prev,
        directorIdFiles: [...prev.directorIdFiles, ...Array.from(files)],
      }))
    } else {
      setFormData((prev) => ({ ...prev, [field]: files[0] }))
    }
  }

  const removeDirectorFile = (index: number) => {
    setFormData((prev) => ({
      ...prev,
      directorIdFiles: prev.directorIdFiles.filter((_, i) => i !== index),
    }))
  }

  const handleSubmit = () => {
    // Submit to maker-checker queue
    alert("Application submitted to Maker-Checker queue!")
    setStep(1)
    setFormData({
      companyName: "",
      contactEmail: "",
      contactPerson: "",
      contactPhone: "",
      headOfficeLocation: "",
      sector: "",
      payrollDates: "",
      cr12File: null,
      kraPinFile: null,
      directorIdFiles: [],
    })
    setActiveTab("pending")
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">Company Onboarding</h1>
        <p className="text-muted-foreground">
          Onboard new employers and manage KYB applications
        </p>
      </div>

      <Tabs value={activeTab} onValueChange={setActiveTab}>
        <TabsList className="grid w-full max-w-md grid-cols-2">
          <TabsTrigger value="new" className="gap-2">
            <Plus className="h-4 w-4" />
            New Application
          </TabsTrigger>
          <TabsTrigger value="pending" className="gap-2">
            <FileText className="h-4 w-4" />
            Pending ({pendingApplications.length})
          </TabsTrigger>
        </TabsList>

        {/* New Application Form */}
        <TabsContent value="new" className="mt-6">
          <Card>
            <CardHeader>
              <div className="flex items-center justify-between">
                <div>
                  <CardTitle className="text-lg">Employer KYB Form</CardTitle>
                  <CardDescription>
                    Complete the company verification process
                  </CardDescription>
                </div>
                <div className="flex items-center gap-2 text-sm text-muted-foreground">
                  Step {step} of {totalSteps}
                </div>
              </div>
              {/* Progress bar */}
              <div className="mt-4">
                <div className="flex items-center gap-2">
                  {[1, 2, 3, 4].map((s) => (
                    <div key={s} className="flex items-center flex-1">
                      <div
                        className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors ${
                          s < step
                            ? "bg-primary text-primary-foreground"
                            : s === step
                            ? "bg-secondary text-secondary-foreground"
                            : "bg-muted text-muted-foreground"
                        }`}
                      >
                        {s < step ? <CheckCircle2 className="h-4 w-4" /> : s}
                      </div>
                      {s < 4 && (
                        <div
                          className={`flex-1 h-1 mx-2 rounded ${
                            s < step ? "bg-primary" : "bg-muted"
                          }`}
                        />
                      )}
                    </div>
                  ))}
                </div>
                <div className="flex justify-between mt-2 text-xs text-muted-foreground">
                  <span>Company Info</span>
                  <span>Contact Details</span>
                  <span>Documents</span>
                  <span>Review</span>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              {/* Step 1: Company Information */}
              {step === 1 && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="companyName">Company Name *</Label>
                    <Input
                      id="companyName"
                      placeholder="Enter company name"
                      value={formData.companyName}
                      onChange={(e) => handleInputChange("companyName", e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="sector">Sector *</Label>
                    <Select
                      value={formData.sector}
                      onValueChange={(value) => handleInputChange("sector", value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="Select sector" />
                      </SelectTrigger>
                      <SelectContent>
                        {sectors.map((sector) => (
                          <SelectItem key={sector} value={sector}>
                            {sector}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="headOfficeLocation">Head Office Location *</Label>
                    <Input
                      id="headOfficeLocation"
                      placeholder="e.g., Nairobi, Kenya"
                      value={formData.headOfficeLocation}
                      onChange={(e) => handleInputChange("headOfficeLocation", e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="payrollDates">Payroll Dates *</Label>
                    <Textarea
                      id="payrollDates"
                      placeholder="e.g., 25th of every month, or 15th and 30th"
                      value={formData.payrollDates}
                      onChange={(e) => handleInputChange("payrollDates", e.target.value)}
                      rows={2}
                    />
                    <p className="text-xs text-muted-foreground">
                      Specify the dates when employees are paid each month
                    </p>
                  </div>
                </div>
              )}

              {/* Step 2: Contact Details */}
              {step === 2 && (
                <div className="space-y-4">
                  <div className="space-y-2">
                    <Label htmlFor="contactPerson">Contact Person Name *</Label>
                    <Input
                      id="contactPerson"
                      placeholder="Enter HR contact name"
                      value={formData.contactPerson}
                      onChange={(e) => handleInputChange("contactPerson", e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="contactEmail">Contact Email *</Label>
                    <Input
                      id="contactEmail"
                      type="email"
                      placeholder="hr@company.com"
                      value={formData.contactEmail}
                      onChange={(e) => handleInputChange("contactEmail", e.target.value)}
                    />
                  </div>

                  <div className="space-y-2">
                    <Label htmlFor="contactPhone">Contact Phone Number *</Label>
                    <Input
                      id="contactPhone"
                      placeholder="+254 7XX XXX XXX"
                      value={formData.contactPhone}
                      onChange={(e) => handleInputChange("contactPhone", e.target.value)}
                    />
                  </div>
                </div>
              )}

              {/* Step 3: Document Upload */}
              {step === 3 && (
                <div className="space-y-6">
                  {/* CR12 / Business License */}
                  <div className="space-y-2">
                    <Label>CR12 or Business License *</Label>
                    <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors">
                      <input
                        type="file"
                        id="cr12"
                        accept=".pdf,.jpg,.jpeg,.png"
                        className="hidden"
                        onChange={(e) => handleFileChange("cr12File", e.target.files)}
                      />
                      <label htmlFor="cr12" className="cursor-pointer">
                        {formData.cr12File ? (
                          <div className="flex items-center justify-center gap-2 text-primary">
                            <CheckCircle2 className="h-5 w-5" />
                            <span>{formData.cr12File.name}</span>
                          </div>
                        ) : (
                          <>
                            <Upload className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                            <p className="text-sm text-muted-foreground">
                              Click to upload CR12 or Business License
                            </p>
                            <p className="text-xs text-muted-foreground mt-1">
                              PDF, JPG, PNG up to 10MB
                            </p>
                          </>
                        )}
                      </label>
                    </div>
                  </div>

                  {/* KRA PIN Certificate */}
                  <div className="space-y-2">
                    <Label>KRA PIN Certificate *</Label>
                    <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors">
                      <input
                        type="file"
                        id="kraPin"
                        accept=".pdf,.jpg,.jpeg,.png"
                        className="hidden"
                        onChange={(e) => handleFileChange("kraPinFile", e.target.files)}
                      />
                      <label htmlFor="kraPin" className="cursor-pointer">
                        {formData.kraPinFile ? (
                          <div className="flex items-center justify-center gap-2 text-primary">
                            <CheckCircle2 className="h-5 w-5" />
                            <span>{formData.kraPinFile.name}</span>
                          </div>
                        ) : (
                          <>
                            <Upload className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                            <p className="text-sm text-muted-foreground">
                              Click to upload KRA PIN Certificate
                            </p>
                            <p className="text-xs text-muted-foreground mt-1">
                              PDF, JPG, PNG up to 10MB
                            </p>
                          </>
                        )}
                      </label>
                    </div>
                  </div>

                  {/* Director IDs */}
                  <div className="space-y-2">
                    <Label>National ID Copies of Directors/Key Stakeholders *</Label>
                    <div className="border-2 border-dashed border-border rounded-lg p-6 text-center hover:border-primary/50 transition-colors">
                      <input
                        type="file"
                        id="directorIds"
                        accept=".pdf,.jpg,.jpeg,.png"
                        className="hidden"
                        multiple
                        onChange={(e) => handleFileChange("directorIdFiles", e.target.files)}
                      />
                      <label htmlFor="directorIds" className="cursor-pointer">
                        <Upload className="h-8 w-8 mx-auto text-muted-foreground mb-2" />
                        <p className="text-sm text-muted-foreground">
                          Click to upload Director ID copies
                        </p>
                        <p className="text-xs text-muted-foreground mt-1">
                          Multiple files allowed - PDF, JPG, PNG
                        </p>
                      </label>
                    </div>
                    {formData.directorIdFiles.length > 0 && (
                      <div className="mt-3 space-y-2">
                        {formData.directorIdFiles.map((file, index) => (
                          <div
                            key={index}
                            className="flex items-center justify-between p-2 bg-muted rounded"
                          >
                            <div className="flex items-center gap-2">
                              <FileText className="h-4 w-4 text-muted-foreground" />
                              <span className="text-sm">{file.name}</span>
                            </div>
                            <Button
                              variant="ghost"
                              size="sm"
                              onClick={() => removeDirectorFile(index)}
                              className="text-destructive hover:text-destructive"
                            >
                              <XCircle className="h-4 w-4" />
                            </Button>
                          </div>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {/* Step 4: Review */}
              {step === 4 && (
                <div className="space-y-6">
                  <div className="bg-muted/50 rounded-lg p-4 space-y-4">
                    <h3 className="font-semibold text-foreground flex items-center gap-2">
                      <Building2 className="h-4 w-4" />
                      Company Information
                    </h3>
                    <div className="grid gap-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Company Name:</span>
                        <span className="font-medium">{formData.companyName || "-"}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Sector:</span>
                        <span className="font-medium">{formData.sector || "-"}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Location:</span>
                        <span className="font-medium">{formData.headOfficeLocation || "-"}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Payroll Dates:</span>
                        <span className="font-medium">{formData.payrollDates || "-"}</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-muted/50 rounded-lg p-4 space-y-4">
                    <h3 className="font-semibold text-foreground">Contact Details</h3>
                    <div className="grid gap-3 text-sm">
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Contact Person:</span>
                        <span className="font-medium">{formData.contactPerson || "-"}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Email:</span>
                        <span className="font-medium">{formData.contactEmail || "-"}</span>
                      </div>
                      <div className="flex justify-between">
                        <span className="text-muted-foreground">Phone:</span>
                        <span className="font-medium">{formData.contactPhone || "-"}</span>
                      </div>
                    </div>
                  </div>

                  <div className="bg-muted/50 rounded-lg p-4 space-y-4">
                    <h3 className="font-semibold text-foreground">Documents</h3>
                    <div className="grid gap-3 text-sm">
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">CR12/Business License:</span>
                        {formData.cr12File ? (
                          <span className="flex items-center gap-1 text-primary">
                            <CheckCircle2 className="h-4 w-4" />
                            Uploaded
                          </span>
                        ) : (
                          <span className="text-destructive">Missing</span>
                        )}
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">KRA PIN Certificate:</span>
                        {formData.kraPinFile ? (
                          <span className="flex items-center gap-1 text-primary">
                            <CheckCircle2 className="h-4 w-4" />
                            Uploaded
                          </span>
                        ) : (
                          <span className="text-destructive">Missing</span>
                        )}
                      </div>
                      <div className="flex justify-between items-center">
                        <span className="text-muted-foreground">Director IDs:</span>
                        {formData.directorIdFiles.length > 0 ? (
                          <span className="flex items-center gap-1 text-primary">
                            <CheckCircle2 className="h-4 w-4" />
                            {formData.directorIdFiles.length} file(s)
                          </span>
                        ) : (
                          <span className="text-destructive">Missing</span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="bg-secondary/20 border border-secondary/40 rounded-lg p-4">
                    <p className="text-sm text-secondary-foreground">
                      <strong>Note:</strong> Upon submission, this application will enter the
                      Maker-Checker queue. A Maker will capture and submit, then a Checker
                      will review all documents against the compliance checklist.
                    </p>
                  </div>
                </div>
              )}

              {/* Navigation buttons */}
              <div className="flex justify-between mt-8 pt-6 border-t border-border">
                <Button
                  variant="outline"
                  onClick={() => setStep((s) => Math.max(1, s - 1))}
                  disabled={step === 1}
                >
                  <ArrowLeft className="h-4 w-4 mr-2" />
                  Previous
                </Button>

                {step < totalSteps ? (
                  <Button
                    onClick={() => setStep((s) => Math.min(totalSteps, s + 1))}
                    className="bg-secondary text-secondary-foreground hover:bg-secondary/90"
                  >
                    Next
                    <ArrowRight className="h-4 w-4 ml-2" />
                  </Button>
                ) : (
                  <Button
                    onClick={handleSubmit}
                    className="bg-primary text-primary-foreground hover:bg-primary/90"
                  >
                    Submit Application
                    <ChevronRight className="h-4 w-4 ml-2" />
                  </Button>
                )}
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Pending Applications */}
        <TabsContent value="pending" className="mt-6">
          <Card>
            <CardHeader>
              <CardTitle className="text-lg">Pending Applications</CardTitle>
              <CardDescription>
                Applications in the Maker-Checker review queue
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                {pendingApplications.map((app) => {
                  const status = statusConfig[app.status]
                  const StatusIcon = status.icon

                  return (
                    <div
                      key={app.id}
                      className="flex items-center justify-between p-4 border border-border rounded-lg hover:bg-muted/50 transition-colors"
                    >
                      <div className="flex items-start gap-4">
                        <div className="w-10 h-10 rounded-full bg-primary/10 flex items-center justify-center">
                          <Building2 className="h-5 w-5 text-primary" />
                        </div>
                        <div>
                          <h3 className="font-medium text-foreground">{app.companyName}</h3>
                          <p className="text-sm text-muted-foreground">
                            Contact: {app.contactPerson}
                          </p>
                          <p className="text-xs text-muted-foreground mt-1">
                            Submitted: {new Date(app.submittedDate).toLocaleDateString()}
                          </p>
                          {app.escalationReason && (
                            <p className="text-xs text-orange-600 mt-1 flex items-center gap-1">
                              <AlertTriangle className="h-3 w-3" />
                              {app.escalationReason}
                            </p>
                          )}
                        </div>
                      </div>
                      <div className="flex items-center gap-3">
                        <Badge className={`${status.color} flex items-center gap-1`}>
                          <StatusIcon className="h-3 w-3" />
                          {status.label}
                        </Badge>
                        <Button variant="outline" size="sm">
                          <Eye className="h-4 w-4 mr-1" />
                          Review
                        </Button>
                      </div>
                    </div>
                  )
                })}
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
