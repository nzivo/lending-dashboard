"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog"
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  Upload,
  Download,
  Search,
  MoreHorizontal,
  CheckCircle2,
  XCircle,
  Clock,
  AlertTriangle,
  UserCheck,
  FileSpreadsheet,
  Send,
  Eye,
  RefreshCw,
} from "lucide-react"

// Mock data for employees
const allEmployees = [
  { id: "EMP001", name: "Wanjiru Kamau", phone: "+254712345678", idNumber: "12345678", company: "Acme Corp", status: "active", limit: 15000, email: "wanjiru@acme.co.ke" },
  { id: "EMP002", name: "Kibe Mwangi", phone: "+254723456789", idNumber: "23456789", company: "Acme Corp", status: "active", limit: 20000, email: "kibe@acme.co.ke" },
  { id: "EMP003", name: "Aisha Mohamed", phone: "+254734567890", idNumber: "34567890", company: "TechStart Ltd", status: "pending_activation", limit: 10000, email: "aisha@techstart.co.ke" },
  { id: "EMP004", name: "James Ochieng", phone: "+254745678901", idNumber: "45678901", company: "TechStart Ltd", status: "active", limit: 25000, email: "james@techstart.co.ke" },
  { id: "EMP005", name: "Grace Njeri", phone: "+254756789012", idNumber: "56789012", company: "Global Finance", status: "inactive", limit: 12000, email: "grace@globalfin.co.ke" },
  { id: "EMP006", name: "Peter Otieno", phone: "+254767890123", idNumber: "67890123", company: "Acme Corp", status: "active", limit: 18000, email: "peter@acme.co.ke" },
]

// Mock data for activation queue
const activationQueue = [
  { id: "ACT001", name: "Mary Wambui", phone: "+254778901234", idNumber: "78901234", company: "Acme Corp", status: "pending_review", idUploaded: true, iprsStatus: "passed", submittedAt: "2026-04-12" },
  { id: "ACT002", name: "John Kipchoge", phone: "+254789012345", idNumber: "89012345", company: "TechStart Ltd", status: "iprs_pending", idUploaded: true, iprsStatus: "pending", submittedAt: "2026-04-11" },
  { id: "ACT003", name: "Sarah Akinyi", phone: "+254790123456", idNumber: "90123456", company: "Global Finance", status: "escalated", idUploaded: true, iprsStatus: "failed", submittedAt: "2026-04-10", escalationReason: "IPRS validation failed - name mismatch" },
  { id: "ACT004", name: "David Mutua", phone: "+254701234567", idNumber: "01234567", company: "Acme Corp", status: "pending_id", idUploaded: false, iprsStatus: "not_started", submittedAt: "2026-04-09" },
  { id: "ACT005", name: "Lucy Muthoni", phone: "+254712345670", idNumber: "12345670", company: "TechStart Ltd", status: "escalated", idUploaded: true, iprsStatus: "failed", submittedAt: "2026-04-08", escalationReason: "ID number mismatch with HR records" },
]

// Mock data for pending reminders
const pendingReminders = [
  { id: "REM001", name: "Michael Odhiambo", phone: "+254723456780", company: "Acme Corp", daysSinceUpload: 5, remindersSent: 0, nextReminder: "Day 7" },
  { id: "REM002", name: "Faith Wanjiku", phone: "+254734567801", company: "TechStart Ltd", daysSinceUpload: 8, remindersSent: 1, nextReminder: "Day 12" },
  { id: "REM003", name: "Brian Kariuki", phone: "+254745678012", company: "Global Finance", daysSinceUpload: 13, remindersSent: 2, nextReminder: "Day 15 (Final)" },
]

const companies = ["All Companies", "Acme Corp", "TechStart Ltd", "Global Finance"]

export default function EmployeesPage() {
  const [searchTerm, setSearchTerm] = useState("")
  const [selectedCompany, setSelectedCompany] = useState("All Companies")
  const [uploadDialogOpen, setUploadDialogOpen] = useState(false)
  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [uploadCompany, setUploadCompany] = useState("")
  const [isUploading, setIsUploading] = useState(false)
  const [viewEmployeeDialog, setViewEmployeeDialog] = useState(false)
  const [selectedEmployee, setSelectedEmployee] = useState<typeof activationQueue[0] | null>(null)

  const filteredEmployees = allEmployees.filter(emp => {
    const matchesSearch = emp.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      emp.idNumber.includes(searchTerm) ||
      emp.phone.includes(searchTerm)
    const matchesCompany = selectedCompany === "All Companies" || emp.company === selectedCompany
    return matchesSearch && matchesCompany
  })

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "active":
        return <Badge className="bg-green-100 text-green-800 hover:bg-green-100">Active</Badge>
      case "pending_activation":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100">Pending Activation</Badge>
      case "inactive":
        return <Badge className="bg-gray-100 text-gray-800 hover:bg-gray-100">Inactive</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const getActivationStatusBadge = (status: string) => {
    switch (status) {
      case "pending_review":
        return <Badge className="bg-blue-100 text-blue-800 hover:bg-blue-100"><Clock className="h-3 w-3 mr-1" />Pending Review</Badge>
      case "iprs_pending":
        return <Badge className="bg-yellow-100 text-yellow-800 hover:bg-yellow-100"><RefreshCw className="h-3 w-3 mr-1" />IPRS Pending</Badge>
      case "escalated":
        return <Badge className="bg-red-100 text-red-800 hover:bg-red-100"><AlertTriangle className="h-3 w-3 mr-1" />Escalated</Badge>
      case "pending_id":
        return <Badge className="bg-orange-100 text-orange-800 hover:bg-orange-100"><Clock className="h-3 w-3 mr-1" />Awaiting ID Upload</Badge>
      default:
        return <Badge variant="secondary">{status}</Badge>
    }
  }

  const handleFileUpload = () => {
    if (!selectedFile || !uploadCompany) return
    setIsUploading(true)
    // Simulate upload
    setTimeout(() => {
      setIsUploading(false)
      setUploadDialogOpen(false)
      setSelectedFile(null)
      setUploadCompany("")
    }, 2000)
  }

  const handleActivate = (id: string) => {
    console.log("Activating employee:", id)
  }

  const handleReject = (id: string) => {
    console.log("Rejecting employee:", id)
  }

  const handleSendReminder = (id: string) => {
    console.log("Sending reminder to:", id)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-2xl font-bold text-foreground">Employee Management</h1>
          <p className="text-muted-foreground">Manage employee onboarding, activation, and records</p>
        </div>
        <div className="flex gap-3">
          <Button variant="outline" className="gap-2">
            <Download className="h-4 w-4" />
            Download Template
          </Button>
          <Dialog open={uploadDialogOpen} onOpenChange={setUploadDialogOpen}>
            <DialogTrigger asChild>
              <Button className="gap-2 bg-primary text-primary-foreground hover:bg-primary/90">
                <Upload className="h-4 w-4" />
                Upload Employee List
              </Button>
            </DialogTrigger>
            <DialogContent className="sm:max-w-md">
              <DialogHeader>
                <DialogTitle>Upload Employee List</DialogTitle>
                <DialogDescription>
                  Upload a CSV/Excel file with employee records. Required fields: Employment Number, Full Name, Phone Number, National ID, Payroll Number, Advance Limit, Email.
                </DialogDescription>
              </DialogHeader>
              <div className="space-y-4 py-4">
                <div className="space-y-2">
                  <Label>Select Company</Label>
                  <Select value={uploadCompany} onValueChange={setUploadCompany}>
                    <SelectTrigger>
                      <SelectValue placeholder="Select company" />
                    </SelectTrigger>
                    <SelectContent>
                      {companies.filter(c => c !== "All Companies").map(company => (
                        <SelectItem key={company} value={company}>{company}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
                <div className="space-y-2">
                  <Label>Employee File (CSV/Excel)</Label>
                  <div className="border-2 border-dashed border-border rounded-lg p-6 text-center">
                    <FileSpreadsheet className="h-10 w-10 mx-auto text-muted-foreground mb-2" />
                    <input
                      type="file"
                      accept=".csv,.xlsx,.xls"
                      className="hidden"
                      id="employee-file"
                      onChange={(e) => setSelectedFile(e.target.files?.[0] || null)}
                    />
                    <label htmlFor="employee-file" className="cursor-pointer">
                      {selectedFile ? (
                        <span className="text-primary font-medium">{selectedFile.name}</span>
                      ) : (
                        <>
                          <span className="text-primary font-medium">Click to upload</span>
                          <span className="text-muted-foreground"> or drag and drop</span>
                        </>
                      )}
                    </label>
                    <p className="text-xs text-muted-foreground mt-1">CSV or Excel file up to 10MB</p>
                  </div>
                </div>
              </div>
              <DialogFooter>
                <Button variant="outline" onClick={() => setUploadDialogOpen(false)}>Cancel</Button>
                <Button 
                  onClick={handleFileUpload} 
                  disabled={!selectedFile || !uploadCompany || isUploading}
                  className="bg-primary text-primary-foreground"
                >
                  {isUploading ? "Uploading..." : "Upload & Validate"}
                </Button>
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Employees</p>
                <p className="text-2xl font-bold text-foreground">1,247</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-primary/10 flex items-center justify-center">
                <UserCheck className="h-6 w-6 text-primary" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Active</p>
                <p className="text-2xl font-bold text-foreground">1,089</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-green-100 flex items-center justify-center">
                <CheckCircle2 className="h-6 w-6 text-green-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Pending Activation</p>
                <p className="text-2xl font-bold text-foreground">124</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-yellow-100 flex items-center justify-center">
                <Clock className="h-6 w-6 text-yellow-600" />
              </div>
            </div>
          </CardContent>
        </Card>
        <Card>
          <CardContent className="pt-6">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Escalated</p>
                <p className="text-2xl font-bold text-foreground">34</p>
              </div>
              <div className="h-12 w-12 rounded-full bg-red-100 flex items-center justify-center">
                <AlertTriangle className="h-6 w-6 text-red-600" />
              </div>
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Tabs */}
      <Tabs defaultValue="all" className="space-y-4">
        <TabsList>
          <TabsTrigger value="all">All Employees</TabsTrigger>
          <TabsTrigger value="activation">Activation Queue</TabsTrigger>
          <TabsTrigger value="reminders">Pending Reminders</TabsTrigger>
        </TabsList>

        {/* All Employees Tab */}
        <TabsContent value="all" className="space-y-4">
          <Card>
            <CardHeader>
              <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
                <CardTitle>Employee Records</CardTitle>
                <div className="flex gap-3">
                  <div className="relative">
                    <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
                    <Input
                      placeholder="Search by name, ID, phone..."
                      className="pl-9 w-64"
                      value={searchTerm}
                      onChange={(e) => setSearchTerm(e.target.value)}
                    />
                  </div>
                  <Select value={selectedCompany} onValueChange={setSelectedCompany}>
                    <SelectTrigger className="w-40">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {companies.map(company => (
                        <SelectItem key={company} value={company}>{company}</SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>
              </div>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Employee ID</TableHead>
                    <TableHead>Name</TableHead>
                    <TableHead>Phone</TableHead>
                    <TableHead>National ID</TableHead>
                    <TableHead>Company</TableHead>
                    <TableHead>Limit (KES)</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead className="w-10"></TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {filteredEmployees.map((employee) => (
                    <TableRow key={employee.id}>
                      <TableCell className="font-medium">{employee.id}</TableCell>
                      <TableCell>{employee.name}</TableCell>
                      <TableCell>{employee.phone}</TableCell>
                      <TableCell>{employee.idNumber}</TableCell>
                      <TableCell>{employee.company}</TableCell>
                      <TableCell>{employee.limit.toLocaleString()}</TableCell>
                      <TableCell>{getStatusBadge(employee.status)}</TableCell>
                      <TableCell>
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreHorizontal className="h-4 w-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem>View Details</DropdownMenuItem>
                            <DropdownMenuItem>Edit Limit</DropdownMenuItem>
                            <DropdownMenuItem>View Loan History</DropdownMenuItem>
                            <DropdownMenuItem className="text-destructive">Deactivate</DropdownMenuItem>
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>

        {/* Activation Queue Tab */}
        <TabsContent value="activation" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Activation Queue</CardTitle>
              <CardDescription>
                Employees awaiting activation after IPRS validation. Review and activate accounts or escalate issues.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Phone</TableHead>
                    <TableHead>National ID</TableHead>
                    <TableHead>Company</TableHead>
                    <TableHead>ID Uploaded</TableHead>
                    <TableHead>IPRS Status</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Submitted</TableHead>
                    <TableHead className="w-24">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {activationQueue.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.name}</TableCell>
                      <TableCell>{item.phone}</TableCell>
                      <TableCell>{item.idNumber}</TableCell>
                      <TableCell>{item.company}</TableCell>
                      <TableCell>
                        {item.idUploaded ? (
                          <CheckCircle2 className="h-5 w-5 text-green-600" />
                        ) : (
                          <XCircle className="h-5 w-5 text-gray-400" />
                        )}
                      </TableCell>
                      <TableCell>
                        {item.iprsStatus === "passed" && <Badge className="bg-green-100 text-green-800">Passed</Badge>}
                        {item.iprsStatus === "pending" && <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>}
                        {item.iprsStatus === "failed" && <Badge className="bg-red-100 text-red-800">Failed</Badge>}
                        {item.iprsStatus === "not_started" && <Badge variant="secondary">Not Started</Badge>}
                      </TableCell>
                      <TableCell>{getActivationStatusBadge(item.status)}</TableCell>
                      <TableCell>{item.submittedAt}</TableCell>
                      <TableCell>
                        <div className="flex gap-1">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => {
                              setSelectedEmployee(item)
                              setViewEmployeeDialog(true)
                            }}
                          >
                            <Eye className="h-4 w-4" />
                          </Button>
                          {item.status === "pending_review" && (
                            <>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="text-green-600 hover:text-green-700 hover:bg-green-50"
                                onClick={() => handleActivate(item.id)}
                              >
                                <CheckCircle2 className="h-4 w-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="icon"
                                className="text-red-600 hover:text-red-700 hover:bg-red-50"
                                onClick={() => handleReject(item.id)}
                              >
                                <XCircle className="h-4 w-4" />
                              </Button>
                            </>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>

          {/* View Employee Dialog */}
          <Dialog open={viewEmployeeDialog} onOpenChange={setViewEmployeeDialog}>
            <DialogContent className="sm:max-w-lg">
              <DialogHeader>
                <DialogTitle>Employee Activation Details</DialogTitle>
              </DialogHeader>
              {selectedEmployee && (
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-4">
                    <div>
                      <Label className="text-muted-foreground">Name</Label>
                      <p className="font-medium">{selectedEmployee.name}</p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">Phone</Label>
                      <p className="font-medium">{selectedEmployee.phone}</p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">National ID</Label>
                      <p className="font-medium">{selectedEmployee.idNumber}</p>
                    </div>
                    <div>
                      <Label className="text-muted-foreground">Company</Label>
                      <p className="font-medium">{selectedEmployee.company}</p>
                    </div>
                  </div>
                  <div className="border-t pt-4">
                    <Label className="text-muted-foreground">Verification Status</Label>
                    <div className="mt-2 space-y-2">
                      <div className="flex items-center justify-between p-2 bg-muted rounded">
                        <span>ID Document Uploaded</span>
                        {selectedEmployee.idUploaded ? (
                          <CheckCircle2 className="h-5 w-5 text-green-600" />
                        ) : (
                          <XCircle className="h-5 w-5 text-red-600" />
                        )}
                      </div>
                      <div className="flex items-center justify-between p-2 bg-muted rounded">
                        <span>IPRS Validation</span>
                        {selectedEmployee.iprsStatus === "passed" && <Badge className="bg-green-100 text-green-800">Passed</Badge>}
                        {selectedEmployee.iprsStatus === "pending" && <Badge className="bg-yellow-100 text-yellow-800">Pending</Badge>}
                        {selectedEmployee.iprsStatus === "failed" && <Badge className="bg-red-100 text-red-800">Failed</Badge>}
                        {selectedEmployee.iprsStatus === "not_started" && <Badge variant="secondary">Not Started</Badge>}
                      </div>
                    </div>
                  </div>
                  {selectedEmployee.escalationReason && (
                    <div className="border-t pt-4">
                      <Label className="text-muted-foreground">Escalation Reason</Label>
                      <p className="mt-1 p-3 bg-red-50 text-red-800 rounded-lg text-sm">
                        {selectedEmployee.escalationReason}
                      </p>
                    </div>
                  )}
                </div>
              )}
              <DialogFooter>
                <Button variant="outline" onClick={() => setViewEmployeeDialog(false)}>Close</Button>
                {selectedEmployee?.status === "pending_review" && (
                  <>
                    <Button variant="destructive" onClick={() => handleReject(selectedEmployee.id)}>Reject</Button>
                    <Button className="bg-green-600 hover:bg-green-700" onClick={() => handleActivate(selectedEmployee.id)}>Activate Account</Button>
                  </>
                )}
                {selectedEmployee?.status === "escalated" && (
                  <>
                    <Button variant="destructive">Reject Permanently</Button>
                    <Button className="bg-primary">Override & Activate</Button>
                  </>
                )}
              </DialogFooter>
            </DialogContent>
          </Dialog>
        </TabsContent>

        {/* Pending Reminders Tab */}
        <TabsContent value="reminders" className="space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Pending Self-Activation Reminders</CardTitle>
              <CardDescription>
                Employees who have not completed self-activation. Automated reminders are sent at Day 7, Day 12, and Day 15 (final).
              </CardDescription>
            </CardHeader>
            <CardContent>
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Name</TableHead>
                    <TableHead>Phone</TableHead>
                    <TableHead>Company</TableHead>
                    <TableHead>Days Since Upload</TableHead>
                    <TableHead>Reminders Sent</TableHead>
                    <TableHead>Next Reminder</TableHead>
                    <TableHead className="w-24">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {pendingReminders.map((item) => (
                    <TableRow key={item.id}>
                      <TableCell className="font-medium">{item.name}</TableCell>
                      <TableCell>{item.phone}</TableCell>
                      <TableCell>{item.company}</TableCell>
                      <TableCell>
                        <Badge variant={item.daysSinceUpload >= 12 ? "destructive" : "secondary"}>
                          {item.daysSinceUpload} days
                        </Badge>
                      </TableCell>
                      <TableCell>{item.remindersSent} / 3</TableCell>
                      <TableCell>{item.nextReminder}</TableCell>
                      <TableCell>
                        <Button
                          variant="outline"
                          size="sm"
                          className="gap-1"
                          onClick={() => handleSendReminder(item.id)}
                        >
                          <Send className="h-3 w-3" />
                          Send Now
                        </Button>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
