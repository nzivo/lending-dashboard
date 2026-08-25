"use client"

import { useState } from "react"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Badge } from "@/components/ui/badge"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import {
  MessageCircle,
  Send,
  RotateCcw,
  CheckCircle2,
  XCircle,
  AlertTriangle,
  User,
  Bot,
  CreditCard,
  Wallet,
} from "lucide-react"

type Message = {
  id: number
  type: "user" | "bot"
  content: string
  buttons?: string[]
  timestamp: string
}

type FlowState =
  | "greeting"
  | "otp_request"
  | "otp_verify"
  | "main_menu"
  | "loan_request"
  | "loan_amount"
  | "loan_confirm"
  | "loan_success"
  | "loan_failed_funds"
  | "loan_failed_cap"
  | "loan_failed_locked"
  | "repay_menu"
  | "repay_amount"
  | "repay_confirm"
  | "repay_success"
  | "balance"
  | "help"

const errorScenarios = [
  {
    id: "insufficient_funds",
    name: "Insufficient Paybill Funds",
    description: "Simulates when Senti Paybill has insufficient funds",
  },
  {
    id: "max_cap",
    name: "Maximum Cap Exceeded",
    description: "Simulates when employee exceeds their monthly limit",
  },
  {
    id: "account_locked",
    name: "Account Lockout",
    description: "Simulates account locked due to security",
  },
]

const botResponses: Record<FlowState, { text: string; buttons?: string[] }> = {
  greeting: {
    text: "Hello! Welcome to Senti - Hassle-free loans. I am your virtual assistant.\n\nTo get started, please verify your identity. I will send a One-Time Password (OTP) to your registered phone number.",
    buttons: ["Send OTP", "Help"],
  },
  otp_request: {
    text: "An OTP has been sent to your phone number ending in ***456.\n\nPlease enter the 6-digit code below:",
  },
  otp_verify: {
    text: "OTP verified successfully! You are now logged in.\n\nHow can I help you today?",
    buttons: ["Request Loan", "Repay Loan", "Check Balance", "Help"],
  },
  main_menu: {
    text: "What would you like to do?",
    buttons: ["Request Loan", "Repay Loan", "Check Balance", "Help"],
  },
  loan_request: {
    text: "Great! Let me check your loan eligibility...\n\nYou are eligible for a salary advance of up to KES 25,000\n\nInterest Rate: 7%\nMax Tenure: 30 days\n\nHow would you like to proceed?",
    buttons: ["Request KES 25,000", "Enter Custom Amount", "Back to Menu"],
  },
  loan_amount: {
    text: "Please enter the loan amount you would like to request.\n\nMinimum: KES 500\nMaximum: KES 25,000",
  },
  loan_confirm: {
    text: "Please review your loan request:\n\n📝 Loan Summary\n━━━━━━━━━━━━━━━\nAmount: KES 15,000\nInterest (7%): KES 1,050\nTotal Repayment: KES 16,050\nDue Date: 13 May 2026\n━━━━━━━━━━━━━━━\n\nDo you want to proceed?",
    buttons: ["Confirm Request", "Cancel"],
  },
  loan_success: {
    text: "Your loan has been approved and disbursed!\n\n✅ Disbursement Successful\n━━━━━━━━━━━━━━━━━━\nAmount: KES 15,000\nSent to: M-PESA (*****456)\nTransaction ID: TXN-2026041301\nRepay by: 13 May 2026\n━━━━━━━━━━━━━━━━━━\n\nThank you for using Senti!",
    buttons: ["Back to Menu", "Exit"],
  },
  loan_failed_funds: {
    text: "❌ Disbursement Failed\n\nWe apologize, but we could not complete your loan request due to insufficient funds in our payment system.\n\nPlease try again later or contact our support team.\n\n📞 Support: 0709-332-000",
    buttons: ["Try Again", "Contact Support", "Back to Menu"],
  },
  loan_failed_cap: {
    text: "❌ Request Denied\n\nYou have exceeded your maximum loan cap for this month.\n\n📊 Your Limit Status\n━━━━━━━━━━━━━━━\nMonthly Limit: KES 25,000\nUsed: KES 25,000\nAvailable: KES 0\n━━━━━━━━━━━━━━━\n\nYour limit resets on: 1 May 2026",
    buttons: ["Check Balance", "Back to Menu"],
  },
  loan_failed_locked: {
    text: "🔒 Account Locked\n\nYour account has been temporarily locked due to security concerns.\n\nPlease contact your HR representative or our support team to unlock your account.\n\n📞 Support: 0709-332-000",
    buttons: ["Contact Support", "Exit"],
  },
  repay_menu: {
    text: "Let me check your outstanding loans...\n\n💰 Outstanding Balance\n━━━━━━━━━━━━━━━\nTotal Due: KES 16,050\nDue Date: 13 May 2026\nStatus: Active\n━━━━━━━━━━━━━━━\n\nHow would you like to repay?",
    buttons: ["Pay Full Amount", "Pay Partial Amount", "Back to Menu"],
  },
  repay_amount: {
    text: "Please enter the amount you want to repay.\n\nOutstanding Balance: KES 16,050",
  },
  repay_confirm: {
    text: "Please confirm your repayment:\n\n💳 Payment Details\n━━━━━━━━━━━━━━━\nAmount: KES 16,050\nMethod: M-PESA\n━━━━━━━━━━━━━━━\n\nYou will receive an M-PESA prompt to complete the payment.",
    buttons: ["Confirm Payment", "Cancel"],
  },
  repay_success: {
    text: "Payment successful!\n\n✅ Repayment Confirmed\n━━━━━━━━━━━━━━━━━━\nAmount Paid: KES 16,050\nTransaction ID: TXN-2026041302\nNew Balance: KES 0\n━━━━━━━━━━━━━━━━━━\n\nThank you for your payment!",
    buttons: ["Back to Menu", "Exit"],
  },
  balance: {
    text: "Here is your account summary:\n\n📊 Account Balance\n━━━━━━━━━━━━━━━\nOutstanding Loan: KES 16,050\nAvailable Credit: KES 8,950\nNext Due Date: 13 May 2026\nLoan Status: Active\n━━━━━━━━━━━━━━━",
    buttons: ["Request Loan", "Repay Loan", "Back to Menu"],
  },
  help: {
    text: "Need assistance? Here are some ways I can help:\n\n📋 Quick Actions:\n• Request a salary advance\n• Repay your loan\n• Check your balance\n\n📞 Contact Support:\nPhone: 0709-332-000\nEmail: support@senti.co.ke\nHours: Mon-Fri, 8AM-6PM",
    buttons: ["Request Loan", "Repay Loan", "Back to Menu"],
  },
}

export default function WhatsAppFlowsPage() {
  const [messages, setMessages] = useState<Message[]>([
    {
      id: 1,
      type: "bot",
      content: botResponses.greeting.text,
      buttons: botResponses.greeting.buttons,
      timestamp: "12:45",
    },
  ])
  const [inputValue, setInputValue] = useState("")
  const [currentState, setCurrentState] = useState<FlowState>("greeting")
  const [selectedError, setSelectedError] = useState<string | null>(null)

  const getTime = () => {
    const now = new Date()
    return `${now.getHours().toString().padStart(2, "0")}:${now.getMinutes().toString().padStart(2, "0")}`
  }

  const addMessage = (type: "user" | "bot", content: string, buttons?: string[]) => {
    setMessages((prev) => [
      ...prev,
      {
        id: prev.length + 1,
        type,
        content,
        buttons,
        timestamp: getTime(),
      },
    ])
  }

  const handleUserInput = (input: string) => {
    addMessage("user", input)

    let nextState: FlowState = currentState
    let errorResponse: { text: string; buttons?: string[] } | null = null

    // State machine logic
    switch (currentState) {
      case "greeting":
        if (input === "Send OTP") {
          nextState = "otp_request"
        } else if (input === "Help") {
          nextState = "help"
        }
        break
      case "otp_request":
        if (input.length === 6) {
          nextState = "otp_verify"
        }
        break
      case "otp_verify":
      case "main_menu":
        if (input === "Request Loan") nextState = "loan_request"
        else if (input === "Repay Loan") nextState = "repay_menu"
        else if (input === "Check Balance") nextState = "balance"
        else if (input === "Help") nextState = "help"
        break
      case "loan_request":
        if (input === "Back to Menu") {
          nextState = "main_menu"
        } else if (input.includes("KES 25,000") || input === "Enter Custom Amount") {
          if (selectedError === "insufficient_funds") {
            nextState = "loan_failed_funds"
          } else if (selectedError === "max_cap") {
            nextState = "loan_failed_cap"
          } else if (selectedError === "account_locked") {
            nextState = "loan_failed_locked"
          } else {
            nextState = "loan_confirm"
          }
        }
        break
      case "loan_amount":
        if (parseInt(input) >= 500 && parseInt(input) <= 25000) {
          nextState = "loan_confirm"
        }
        break
      case "loan_confirm":
        if (input === "Confirm Request") nextState = "loan_success"
        else if (input === "Cancel") nextState = "main_menu"
        break
      case "loan_failed_funds":
      case "loan_failed_cap":
        if (input === "Back to Menu" || input === "Try Again") nextState = "main_menu"
        else if (input === "Check Balance") nextState = "balance"
        break
      case "loan_failed_locked":
        // Stay locked
        break
      case "loan_success":
      case "repay_success":
        if (input === "Back to Menu") nextState = "main_menu"
        break
      case "repay_menu":
        if (input === "Back to Menu") nextState = "main_menu"
        else if (input === "Pay Full Amount" || input === "Pay Partial Amount") {
          nextState = "repay_confirm"
        }
        break
      case "repay_confirm":
        if (input === "Confirm Payment") nextState = "repay_success"
        else if (input === "Cancel") nextState = "main_menu"
        break
      case "balance":
      case "help":
        if (input === "Request Loan") nextState = "loan_request"
        else if (input === "Repay Loan") nextState = "repay_menu"
        else if (input === "Back to Menu") nextState = "main_menu"
        break
    }

    setCurrentState(nextState)
    setTimeout(() => {
      const response = botResponses[nextState]
      addMessage("bot", response.text, response.buttons)
    }, 500)
  }

  const resetChat = () => {
    setMessages([
      {
        id: 1,
        type: "bot",
        content: botResponses.greeting.text,
        buttons: botResponses.greeting.buttons,
        timestamp: getTime(),
      },
    ])
    setCurrentState("greeting")
    setInputValue("")
    setSelectedError(null)
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-foreground">WhatsApp Flow Simulator</h1>
        <p className="text-muted-foreground">
          Test and preview WhatsApp chatbot flows for disbursement and repayment
        </p>
      </div>

      <Tabs defaultValue="simulator" className="space-y-6">
        <TabsList>
          <TabsTrigger value="simulator">Chat Simulator</TabsTrigger>
          <TabsTrigger value="scripts">Conversation Scripts</TabsTrigger>
          <TabsTrigger value="errors">Error Messages</TabsTrigger>
        </TabsList>

        <TabsContent value="simulator" className="space-y-6">
          <div className="grid gap-6 lg:grid-cols-2">
            {/* Phone Simulator */}
            <Card>
              <CardHeader>
                <div className="flex items-center justify-between">
                  <div>
                    <CardTitle className="text-lg">WhatsApp Simulator</CardTitle>
                    <CardDescription>Message Senti on WhatsApp</CardDescription>
                  </div>
                  <Button variant="outline" size="sm" onClick={resetChat}>
                    <RotateCcw className="h-4 w-4 mr-2" />
                    Reset
                  </Button>
                </div>
              </CardHeader>
              <CardContent>
                <div className="mx-auto max-w-sm">
                  {/* Phone frame */}
                  <div className="bg-foreground rounded-3xl p-3 shadow-xl">
                    <div className="bg-background rounded-2xl overflow-hidden">
                      {/* WhatsApp header */}
                      <div className="bg-[#075E54] px-4 py-3 flex items-center gap-3">
                        <div className="w-10 h-10 rounded-full bg-secondary flex items-center justify-center">
                          <span className="text-lg font-bold text-secondary-foreground">S</span>
                        </div>
                        <div className="flex-1">
                          <p className="text-white font-medium text-sm">Senti Loans</p>
                          <p className="text-white/70 text-xs">Online</p>
                        </div>
                      </div>

                      {/* Chat area */}
                      <div className="bg-[#ECE5DD] h-96 overflow-y-auto p-3 space-y-3">
                        {messages.map((msg) => (
                          <div
                            key={msg.id}
                            className={`flex ${msg.type === "user" ? "justify-end" : "justify-start"}`}
                          >
                            <div
                              className={`max-w-[85%] rounded-lg p-3 ${
                                msg.type === "user"
                                  ? "bg-[#DCF8C6] rounded-tr-none"
                                  : "bg-white rounded-tl-none"
                              }`}
                            >
                              <p className="text-sm whitespace-pre-wrap text-foreground">{msg.content}</p>
                              {msg.buttons && (
                                <div className="mt-2 space-y-1">
                                  {msg.buttons.map((btn) => (
                                    <button
                                      key={btn}
                                      onClick={() => handleUserInput(btn)}
                                      className="block w-full text-left text-sm text-primary hover:text-primary/80 py-1 px-2 rounded bg-primary/5 hover:bg-primary/10 transition-colors"
                                    >
                                      {btn}
                                    </button>
                                  ))}
                                </div>
                              )}
                              <p className="text-xs text-muted-foreground mt-1 text-right">
                                {msg.timestamp}
                              </p>
                            </div>
                          </div>
                        ))}
                      </div>

                      {/* Input area */}
                      <div className="bg-[#F0F0F0] p-2 flex gap-2">
                        <Input
                          value={inputValue}
                          onChange={(e) => setInputValue(e.target.value)}
                          placeholder="Type a message..."
                          className="flex-1 bg-white border-0"
                          onKeyDown={(e) => {
                            if (e.key === "Enter" && inputValue.trim()) {
                              handleUserInput(inputValue.trim())
                              setInputValue("")
                            }
                          }}
                        />
                        <Button
                          size="icon"
                          className="bg-[#075E54] hover:bg-[#064E46]"
                          onClick={() => {
                            if (inputValue.trim()) {
                              handleUserInput(inputValue.trim())
                              setInputValue("")
                            }
                          }}
                        >
                          <Send className="h-4 w-4" />
                        </Button>
                      </div>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Controls */}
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

              {/* Quick Actions */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Quick Test Actions</CardTitle>
                  <CardDescription>Jump to specific flows</CardDescription>
                </CardHeader>
                <CardContent className="space-y-2">
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => {
                      resetChat()
                      setTimeout(() => handleUserInput("Send OTP"), 100)
                    }}
                  >
                    <CreditCard className="h-4 w-4 mr-2" />
                    Start Loan Request Flow
                  </Button>
                  <Button
                    variant="outline"
                    className="w-full justify-start"
                    onClick={() => {
                      resetChat()
                      setTimeout(() => {
                        handleUserInput("Send OTP")
                        setTimeout(() => handleUserInput("123456"), 600)
                      }, 100)
                    }}
                  >
                    <Wallet className="h-4 w-4 mr-2" />
                    Start Repayment Flow
                  </Button>
                </CardContent>
              </Card>

              {/* Current State */}
              <Card>
                <CardHeader>
                  <CardTitle className="text-lg">Current State</CardTitle>
                </CardHeader>
                <CardContent>
                  <Badge variant="outline" className="capitalize text-base py-1 px-3">
                    {currentState.replace(/_/g, " ")}
                  </Badge>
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
                <CardDescription>WhatsApp conversation flow for loan requests</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex gap-3">
                    <Bot className="h-5 w-5 text-primary shrink-0 mt-1" />
                    <div className="p-3 bg-muted rounded-lg flex-1">
                      <p className="text-xs font-medium text-muted-foreground mb-1">Bot: Welcome</p>
                      <p className="text-sm">Greets user, requests OTP verification</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <User className="h-5 w-5 text-secondary-foreground shrink-0 mt-1" />
                    <div className="p-3 bg-secondary/20 rounded-lg flex-1">
                      <p className="text-xs font-medium text-secondary-foreground mb-1">User: Send OTP</p>
                      <p className="text-sm">User requests OTP</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <User className="h-5 w-5 text-secondary-foreground shrink-0 mt-1" />
                    <div className="p-3 bg-secondary/20 rounded-lg flex-1">
                      <p className="text-xs font-medium text-secondary-foreground mb-1">User: OTP Entry</p>
                      <p className="text-sm">User enters 6-digit OTP</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Bot className="h-5 w-5 text-primary shrink-0 mt-1" />
                    <div className="p-3 bg-muted rounded-lg flex-1">
                      <p className="text-xs font-medium text-muted-foreground mb-1">Bot: Main Menu</p>
                      <p className="text-sm">Shows quick-reply buttons for actions</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <User className="h-5 w-5 text-secondary-foreground shrink-0 mt-1" />
                    <div className="p-3 bg-secondary/20 rounded-lg flex-1">
                      <p className="text-xs font-medium text-secondary-foreground mb-1">User: Request Loan</p>
                      <p className="text-sm">User taps Request Loan button</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Bot className="h-5 w-5 text-primary shrink-0 mt-1" />
                    <div className="p-3 bg-muted rounded-lg flex-1">
                      <p className="text-xs font-medium text-muted-foreground mb-1">Bot: Eligibility</p>
                      <p className="text-sm">Shows eligible amount and terms</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Bot className="h-5 w-5 text-primary shrink-0 mt-1" />
                    <div className="p-3 bg-primary/10 rounded-lg flex-1 border border-primary/20">
                      <p className="text-xs font-medium text-primary mb-1">Bot: Success</p>
                      <p className="text-sm">Confirms disbursement with transaction details</p>
                    </div>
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
                <CardDescription>WhatsApp conversation flow for repayments</CardDescription>
              </CardHeader>
              <CardContent>
                <div className="space-y-3">
                  <div className="flex gap-3">
                    <Bot className="h-5 w-5 text-primary shrink-0 mt-1" />
                    <div className="p-3 bg-muted rounded-lg flex-1">
                      <p className="text-xs font-medium text-muted-foreground mb-1">Bot: Welcome + Auth</p>
                      <p className="text-sm">User authenticates via OTP</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <User className="h-5 w-5 text-secondary-foreground shrink-0 mt-1" />
                    <div className="p-3 bg-secondary/20 rounded-lg flex-1">
                      <p className="text-xs font-medium text-secondary-foreground mb-1">User: Repay Loan</p>
                      <p className="text-sm">User selects repay option</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Bot className="h-5 w-5 text-primary shrink-0 mt-1" />
                    <div className="p-3 bg-muted rounded-lg flex-1">
                      <p className="text-xs font-medium text-muted-foreground mb-1">Bot: Balance</p>
                      <p className="text-sm">Shows outstanding balance and due date</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <User className="h-5 w-5 text-secondary-foreground shrink-0 mt-1" />
                    <div className="p-3 bg-secondary/20 rounded-lg flex-1">
                      <p className="text-xs font-medium text-secondary-foreground mb-1">User: Pay Amount</p>
                      <p className="text-sm">Selects full or partial payment</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Bot className="h-5 w-5 text-primary shrink-0 mt-1" />
                    <div className="p-3 bg-muted rounded-lg flex-1">
                      <p className="text-xs font-medium text-muted-foreground mb-1">Bot: STK Push</p>
                      <p className="text-sm">Sends M-PESA payment prompt</p>
                    </div>
                  </div>
                  <div className="flex gap-3">
                    <Bot className="h-5 w-5 text-primary shrink-0 mt-1" />
                    <div className="p-3 bg-secondary/20 rounded-lg flex-1 border border-secondary/30">
                      <p className="text-xs font-medium text-secondary-foreground mb-1">Bot: Success</p>
                      <p className="text-sm">Confirms payment with new balance</p>
                    </div>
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
                <CardTitle className="text-lg">WhatsApp Error Messages</CardTitle>
              </div>
              <CardDescription>Actionable error messages for all failure states</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-4">
                <div className="p-4 border border-destructive/30 bg-destructive/5 rounded-lg">
                  <div className="flex items-center gap-2 mb-3">
                    <Badge variant="destructive">Insufficient Funds</Badge>
                  </div>
                  <div className="bg-white rounded-lg p-3 max-w-sm">
                    <p className="text-sm whitespace-pre-wrap">
{`❌ Disbursement Failed

We apologize, but we could not complete your loan request due to insufficient funds in our payment system.

Please try again later or contact our support team.

📞 Support: 0709-332-000`}
                    </p>
                    <div className="mt-2 space-y-1">
                      <div className="text-sm text-primary bg-primary/5 py-1 px-2 rounded">Try Again</div>
                      <div className="text-sm text-primary bg-primary/5 py-1 px-2 rounded">Contact Support</div>
                    </div>
                  </div>
                </div>

                <div className="p-4 border border-secondary/30 bg-secondary/10 rounded-lg">
                  <div className="flex items-center gap-2 mb-3">
                    <Badge className="bg-secondary text-secondary-foreground">Max Cap Exceeded</Badge>
                  </div>
                  <div className="bg-white rounded-lg p-3 max-w-sm">
                    <p className="text-sm whitespace-pre-wrap">
{`❌ Request Denied

You have exceeded your maximum loan cap for this month.

📊 Your Limit Status
━━━━━━━━━━━━━━━
Monthly Limit: KES 25,000
Used: KES 25,000
Available: KES 0
━━━━━━━━━━━━━━━

Your limit resets on: 1 May 2026`}
                    </p>
                  </div>
                </div>

                <div className="p-4 border border-destructive/30 bg-destructive/5 rounded-lg">
                  <div className="flex items-center gap-2 mb-3">
                    <Badge variant="destructive">Account Locked</Badge>
                  </div>
                  <div className="bg-white rounded-lg p-3 max-w-sm">
                    <p className="text-sm whitespace-pre-wrap">
{`🔒 Account Locked

Your account has been temporarily locked due to security concerns.

Please contact your HR representative or our support team to unlock your account.

📞 Support: 0709-332-000`}
                    </p>
                  </div>
                </div>

                <div className="p-4 border border-destructive/30 bg-destructive/5 rounded-lg">
                  <div className="flex items-center gap-2 mb-3">
                    <Badge variant="destructive">Invalid OTP</Badge>
                  </div>
                  <div className="bg-white rounded-lg p-3 max-w-sm">
                    <p className="text-sm whitespace-pre-wrap">
{`❌ Invalid OTP

The code you entered is incorrect or has expired.

Please request a new OTP and try again.

Attempts remaining: 2`}
                    </p>
                    <div className="mt-2 space-y-1">
                      <div className="text-sm text-primary bg-primary/5 py-1 px-2 rounded">Resend OTP</div>
                    </div>
                  </div>
                </div>

                <div className="p-4 border border-muted bg-muted/50 rounded-lg">
                  <div className="flex items-center gap-2 mb-3">
                    <Badge variant="outline">Service Unavailable</Badge>
                  </div>
                  <div className="bg-white rounded-lg p-3 max-w-sm">
                    <p className="text-sm whitespace-pre-wrap">
{`⚠️ Service Temporarily Unavailable

We are experiencing technical difficulties. Please try again in a few minutes.

If the problem persists, please contact our support team.

📞 Support: 0709-332-000`}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  )
}
