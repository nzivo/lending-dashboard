"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  Hash,
  ArrowRight,
  RotateCcw,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  Smartphone,
  CreditCard,
  Wallet,
} from "lucide-react"

// USSD Flow States
type FlowState = 
  | "welcome"
  | "pin_entry"
  | "main_menu"
  | "loan_request"
  | "loan_amount"
  | "loan_confirm"
  | "loan_success"
  | "loan_failed_funds"
  | "loan_failed_cap"
  | "loan_failed_locked"
  | "repay_menu"
  | "repay_confirm"
  | "repay_success"
  | "balance_check"
  | "exit"

type FlowType = "disbursement" | "repayment"

const ussdMessages: Record<FlowState, { text: string; options?: string[]; input?: string }> = {
  welcome: {
    text: "Welcome to Senti\nHassle-free loans\n\nEnter your 4-digit PIN to continue:",
    input: "pin",
  },
  pin_entry: {
    text: "PIN accepted.\n\nMain Menu:\n1. Request Loan\n2. Repay Loan\n3. Check Balance\n4. Exit",
    options: ["1", "2", "3", "4"],
  },
  main_menu: {
    text: "Main Menu:\n1. Request Loan\n2. Repay Loan\n3. Check Balance\n4. Exit",
    options: ["1", "2", "3", "4"],
  },
  loan_request: {
    text: "Request Salary Advance\n\nYour eligible amount: KES 25,000\nInterest rate: 7%\nMax tenure: 30 days\n\n1. Request full amount\n2. Enter custom amount\n0. Back",
    options: ["1", "2", "0"],
  },
  loan_amount: {
    text: "Enter loan amount (KES):\n\nMin: KES 500\nMax: KES 25,000",
    input: "amount",
  },
  loan_confirm: {
    text: "Confirm Loan Request\n\nAmount: KES 15,000\nInterest (7%): KES 1,050\nTotal Repayment: KES 16,050\nDue Date: 13 May 2026\n\n1. Confirm\n2. Cancel",
    options: ["1", "2"],
  },
  loan_success: {
    text: "SUCCESS!\n\nYour loan of KES 15,000 has been approved and disbursed to your M-PESA.\n\nTransaction ID: TXN-2026041301\nRepay by: 13 May 2026\n\nThank you for using Senti!",
  },
  loan_failed_funds: {
    text: "DISBURSEMENT FAILED\n\nWe apologize, but we could not complete your request due to insufficient funds in our Paybill.\n\nPlease try again later or contact support.\n\n0. Back to Menu",
    options: ["0"],
  },
  loan_failed_cap: {
    text: "REQUEST DENIED\n\nYou have exceeded your maximum loan cap for this month.\n\nYour limit resets on: 1 May 2026\n\n0. Back to Menu",
    options: ["0"],
  },
  loan_failed_locked: {
    text: "ACCOUNT LOCKED\n\nYour account has been temporarily locked due to multiple failed PIN attempts.\n\nPlease contact your HR or Senti support.\n\n0. Exit",
    options: ["0"],
  },
  repay_menu: {
    text: "Repay Loan\n\nOutstanding Balance: KES 16,050\nDue Date: 13 May 2026\n\n1. Repay full amount\n2. Repay partial amount\n0. Back",
    options: ["1", "2", "0"],
  },
  repay_confirm: {
    text: "Confirm Repayment\n\nAmount: KES 16,050\nPayment Method: M-PESA\n\nYou will receive an STK push.\n\n1. Confirm\n2. Cancel",
    options: ["1", "2"],
  },
  repay_success: {
    text: "REPAYMENT SUCCESSFUL!\n\nAmount Paid: KES 16,050\nTransaction ID: TXN-2026041302\nNew Balance: KES 0\n\nThank you for your payment!",
  },
  balance_check: {
    text: "Account Balance\n\nOutstanding Loan: KES 16,050\nAvailable Credit: KES 8,950\nNext Due Date: 13 May 2026\n\n0. Back to Menu",
    options: ["0"],
  },
  exit: {
    text: "Thank you for using Senti!\n\nFor support, call: 0709-332-000\n\nGoodbye!",
  },
}

const errorScenarios = [
  {
    id: "insufficient_funds",
    name: "Insufficient Paybill Funds",
    description: "Simulates when Senti Paybill has insufficient funds for disbursement",
    state: "loan_failed_funds" as FlowState,
  },
  {
    id: "max_cap",
    name: "Maximum Cap Exceeded",
    description: "Simulates when employee exceeds their monthly loan limit",
    state: "loan_failed_cap" as FlowState,
  },
  {
    id: "account_locked",
    name: "Account Lockout",
    description: "Simulates account locked due to failed PIN attempts",
    state: "loan_failed_locked" as FlowState,
  },
]

export default function USSDFlowsPage() {
  const [currentState, setCurrentState] = useState<FlowState>("welcome")
  const [inputValue, setInputValue] = useState("")
  const [flowHistory, setFlowHistory] = useState<{ state: FlowState; input?: string }[]>([])
  const [selectedError, setSelectedError] = useState<string | null>(null)
  const [flowType, setFlowType] = useState<FlowType>("disbursement")

  const resetFlow = () => {
    setCurrentState("welcome")
    setInputValue("")
    setFlowHistory([])
    setSelectedError(null)
  }

  const handleInput = (value: string) => {
    setFlowHistory([...flowHistory, { state: currentState, input: value }])
    
    // State machine logic
    switch (currentState) {
      case "welcome":
        if (value.length === 4) {
          setCurrentState("pin_entry")
        }
        break
      case "pin_entry":
      case "main_menu":
        if (value === "1") setCurrentState("loan_request")
        else if (value === "2") setCurrentState("repay_menu")
        else if (value === "3") setCurrentState("balance_check")
        else if (value === "4") setCurrentState("exit")
        break
      case "loan_request":
        if (value === "0") setCurrentState("main_menu")
        else if (value === "1" || value === "2") {
          if (selectedError) {
            const error = errorScenarios.find(e => e.id === selectedError)
            if (error) {
              setCurrentState(error.state)
            } else {
              setCurrentState("loan_confirm")
            }
          } else {
            setCurrentState("loan_confirm")
          }
        }
        break
      case "loan_amount":
        if (parseInt(value) >= 500 && parseInt(value) <= 25000) {
          setCurrentState("loan_confirm")
        }
        break
      case "loan_confirm":
        if (value === "1") setCurrentState("loan_success")
        else if (value === "2") setCurrentState("main_menu")
        break
      case "loan_failed_funds":
      case "loan_failed_cap":
        if (value === "0") setCurrentState("main_menu")
        break
      case "loan_failed_locked":
        if (value === "0") setCurrentState("exit")
        break
      case "repay_menu":
        if (value === "0") setCurrentState("main_menu")
        else if (value === "1" || value === "2") setCurrentState("repay_confirm")
        break
      case "repay_confirm":
        if (value === "1") setCurrentState("repay_success")
        else if (value === "2") setCurrentState("main_menu")
        break
      case "balance_check":
        if (value === "0") setCurrentState("main_menu")
        break
    }
    setInputValue("")
  }

  const currentMessage = ussdMessages[currentState]
  const isEndState = ["loan_success", "repay_success", "exit"].includes(currentState)

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">USSD Flow Simulator</h1>
        <p className="text-muted-foreground">
          Test and preview USSD disbursement and repayment flows
        </p>
      </div>

      <Tabs defaultValue="simulator" className="space-y-6">
        <TabsList>
          <TabsTrigger value="simulator">Flow Simulator</TabsTrigger>
          <TabsTrigger value="scripts">Flow Scripts</TabsTrigger>
          <TabsTrigger value="errors">Error Messages</TabsTrigger>
        </TabsList>

        <TabsContent value="simulator" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Phone Simulator */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg">USSD Simulator</CardTitle>
                    <CardDescription>Dial *483*100# to start</CardDescription>
                  </div>
                  <Button variant="outline" size="sm" onClick={resetFlow}>
                    <RotateCcw className="h-4 w-4 mr-2" />
                    Reset
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="mx-auto max-w-xs">
                  {/* Phone frame */}
                  <div className="bg-foreground rounded-3xl p-3 shadow-xl">
                    <div className="bg-background rounded-2xl overflow-hidden">
                      {/* Phone header */}
                      <div className="bg-muted px-4 py-2 flex items-center justify-between text-xs text-muted-foreground">
                        <span>Safaricom</span>
                        <span>12:45</span>
                      </div>
                      
                      {/* USSD Screen */}
                      <div className="bg-muted/50 p-4 min-h-80">
                        <div className="bg-card rounded-lg p-4 shadow-sm border border-border">
                          <div className="flex items-center gap-2 mb-3 pb-3 border-b border-border">
                            <Hash className="h-4 w-4 text-primary" />
                            <span className="text-sm font-medium">USSD *483*100#</span>
                          </div>
                          
                          <pre className="whitespace-pre-wrap text-sm text-foreground font-mono leading-relaxed">
                            {currentMessage.text}
                          </pre>
                          
                          {!isEndState && (
                            <div className="mt-4 pt-4 border-t border-border">
                              <div className="flex gap-2">
                                <Input
                                  value={inputValue}
                                  onChange={(e) => setInputValue(e.target.value)}
                                  placeholder={currentMessage.input === "pin" ? "****" : "Enter response"}
                                  type={currentMessage.input === "pin" ? "password" : "text"}
                                  className="flex-1"
                                  onKeyDown={(e) => {
                                    if (e.key === "Enter" && inputValue) {
                                      handleInput(inputValue)
                                    }
                                  }}
                                />
                                <Button
                                  size="sm"
                                  onClick={() => inputValue && handleInput(inputValue)}
                                  disabled={!inputValue}
                                >
                                  <ArrowRight className="h-4 w-4" />
                                </Button>
                              </div>
                              
                              {currentMessage.options && (
                                <div className="flex flex-wrap gap-2 mt-3">
                                  {currentMessage.options.map((opt) => (
                                    <Button
                                      key={opt}
                                      variant="outline"
                                      size="sm"
                                      onClick={() => handleInput(opt)}
                                      className="min-w-10"
                                    >
                                      {opt}
                                    </Button>
                                  ))}
                                </div>
                              )}
                            </div>
                          )}
                          
                          {isEndState && (
                            <Button
                              className="w-full mt-4"
                              onClick={resetFlow}
                            >
                              Start New Session
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Controls & History */}
            <div className="space-y-6">
              {/* Error Simulation */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Error Simulation</CardTitle>
                  <CardDescription>Select an error scenario to test</CardDescription>
                </CardHeader>
                <CardContent className="space-y-3">
                  <Button
                    variant={selectedError === null ? "default" : "outline"}
                    className="w-full justify-start"
                    onClick={() => setSelectedError(null)}
                  >
                    <CheckCircle2 className="h-4 w-4 mr-2" />
                    Happy Path (Success)
                  </Button>
                  {errorScenarios.map((scenario) => (
                    <Button
                      key={scenario.id}
                      variant={selectedError === scenario.id ? "default" : "outline"}
                      className="w-full justify-start text-left"
                      onClick={() => setSelectedError(scenario.id)}
                    >
                      <XCircle className="h-4 w-4 mr-2 shrink-0" />
                      <div className="flex-1 min-w-0">
                        <div className="font-medium">{scenario.name}</div>
                        <div className="text-xs opacity-70 truncate">{scenario.description}</div>
                      </div>
                    </Button>
                  ))}
                </CardContent>
              </Card>

              {/* Flow History */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Session History</CardTitle>
                  <CardDescription>Track user journey through the flow</CardDescription>
                </CardHeader>
                <CardContent>
                  {flowHistory.length === 0 ? (
                    <p className="text-sm text-muted-foreground text-center py-4">
                      No interactions yet. Start by entering your PIN.
                    </p>
                  ) : (
                    <div className="space-y-2 max-h-48 overflow-y-auto">
                      {flowHistory.map((item, index) => (
                        <div
                          key={index}
                          className="flex items-center gap-3 text-sm p-2 rounded-lg bg-muted/50"
                        >
                          <span className="text-xs text-muted-foreground w-6">
                            {index + 1}.
                          </span>
                          <Badge variant="outline" className="capitalize">
                            {item.state.replace(/_/g, " ")}
                          </Badge>
                          {item.input && (
                            <span className="text-muted-foreground">
                              Input: <strong>{item.input}</strong>
                            </span>
                          )}
                        </div>
                      ))}
                    </div>
                  )}
                </CardContent>
              </Card>
            </div>
          </div>
        </TabsContent>

        <TabsContent value="scripts" className="space-y-6">
          <div className="grid gap-6 md:grid-cols-2">
            {/* Disbursement Flow */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <CreditCard className="h-5 w-5 text-primary" />
                  <CardTitle className="text-lg">Loan Disbursement Flow</CardTitle>
                </div>
                <CardDescription>USSD flow for requesting salary advances</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-3 bg-muted rounded-lg">
                    <p className="text-xs font-medium text-muted-foreground mb-1">Step 1: Welcome</p>
                    <p className="text-sm font-mono">Dial *483*100# → Enter PIN</p>
                  </div>
                  <div className="p-3 bg-muted rounded-lg">
                    <p className="text-xs font-medium text-muted-foreground mb-1">Step 2: Main Menu</p>
                    <p className="text-sm font-mono">Select &quot;1. Request Loan&quot;</p>
                  </div>
                  <div className="p-3 bg-muted rounded-lg">
                    <p className="text-xs font-medium text-muted-foreground mb-1">Step 3: Amount Selection</p>
                    <p className="text-sm font-mono">Choose full amount or enter custom</p>
                  </div>
                  <div className="p-3 bg-muted rounded-lg">
                    <p className="text-xs font-medium text-muted-foreground mb-1">Step 4: Confirmation</p>
                    <p className="text-sm font-mono">Review terms → Confirm</p>
                  </div>
                  <div className="p-3 bg-primary/10 rounded-lg border border-primary/20">
                    <p className="text-xs font-medium text-primary mb-1">Step 5: Success</p>
                    <p className="text-sm font-mono">Disbursement to M-PESA</p>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Repayment Flow */}
            <Card>
              <CardHeader>
                <div className="flex items-center gap-2">
                  <Wallet className="h-5 w-5 text-secondary-foreground" />
                  <CardTitle className="text-lg">Loan Repayment Flow</CardTitle>
                </div>
                <CardDescription>USSD flow for employee-initiated repayments</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-4">
                  <div className="p-3 bg-muted rounded-lg">
                    <p className="text-xs font-medium text-muted-foreground mb-1">Step 1: Welcome</p>
                    <p className="text-sm font-mono">Dial *483*100# → Enter PIN</p>
                  </div>
                  <div className="p-3 bg-muted rounded-lg">
                    <p className="text-xs font-medium text-muted-foreground mb-1">Step 2: Main Menu</p>
                    <p className="text-sm font-mono">Select &quot;2. Repay Loan&quot;</p>
                  </div>
                  <div className="p-3 bg-muted rounded-lg">
                    <p className="text-xs font-medium text-muted-foreground mb-1">Step 3: Repayment Options</p>
                    <p className="text-sm font-mono">Full or partial repayment</p>
                  </div>
                  <div className="p-3 bg-muted rounded-lg">
                    <p className="text-xs font-medium text-muted-foreground mb-1">Step 4: STK Push</p>
                    <p className="text-sm font-mono">M-PESA prompt sent to phone</p>
                  </div>
                  <div className="p-3 bg-secondary/20 rounded-lg border border-secondary/30">
                    <p className="text-xs font-medium text-secondary-foreground mb-1">Step 5: Success</p>
                    <p className="text-sm font-mono">Payment confirmed</p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </div>
        </TabsContent>

        <TabsContent value="errors" className="space-y-6">
          <Card>
            <CardHeader>
              <div className="flex items-center gap-2">
                <AlertTriangle className="h-5 w-5 text-secondary-foreground" />
                <CardTitle className="text-lg">Error Message Templates</CardTitle>
              </div>
              <CardDescription>Standardized error messages for all failure states</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 border border-destructive/30 bg-destructive/5 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="destructive">Insufficient Funds</Badge>
                  </div>
                  <pre className="text-sm font-mono whitespace-pre-wrap text-foreground">
{`DISBURSEMENT FAILED

We apologize, but we could not complete your request due to insufficient funds in our Paybill.

Please try again later or contact support.

Support: 0709-332-000`}
                  </pre>
                </div>

                <div className="p-4 border border-secondary/30 bg-secondary/10 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge className="bg-secondary text-secondary-foreground">Max Cap Exceeded</Badge>
                  </div>
                  <pre className="text-sm font-mono whitespace-pre-wrap text-foreground">
{`REQUEST DENIED

You have exceeded your maximum loan cap for this month.

Current Limit: KES 25,000
Used: KES 25,000
Available: KES 0

Your limit resets on: 1 May 2026`}
                  </pre>
                </div>

                <div className="p-4 border border-destructive/30 bg-destructive/5 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="destructive">Account Locked</Badge>
                  </div>
                  <pre className="text-sm font-mono whitespace-pre-wrap text-foreground">
{`ACCOUNT LOCKED

Your account has been temporarily locked due to multiple failed PIN attempts.

Please contact your HR representative or Senti support to unlock your account.

Support: 0709-332-000`}
                  </pre>
                </div>

                <div className="p-4 border border-muted bg-muted/50 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="outline">Service Unavailable</Badge>
                  </div>
                  <pre className="text-sm font-mono whitespace-pre-wrap text-foreground">
{`SERVICE TEMPORARILY UNAVAILABLE

We are experiencing technical difficulties. Please try again in a few minutes.

If the problem persists, contact support.

Support: 0709-332-000`}
                  </pre>
                </div>

                <div className="p-4 border border-destructive/30 bg-destructive/5 rounded-lg">
                  <div className="flex items-center gap-2 mb-2">
                    <Badge variant="destructive">Invalid PIN</Badge>
                  </div>
                  <pre className="text-sm font-mono whitespace-pre-wrap text-foreground">
{`INVALID PIN

The PIN you entered is incorrect.

Attempts remaining: 2

Please try again or contact support to reset your PIN.`}
                  </pre>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
