#!/usr/bin/env python3
# -*- coding: utf-8 -*-
"""
🎨 محسن واجهة التطبيق الخارق للعلامة الزرقاء
UI Enhancer for Super Blue Badge App
"""

import tkinter as tk
from tkinter import ttk, messagebox
import json
from datetime import datetime

class ModernUI:
    """فئة تحسين الواجهة الحديثة"""
    
    def __init__(self):
        # الألوان الحديثة
        self.colors = {
            'primary': '#3b82f6',      # أزرق أساسي
            'secondary': '#64748b',    # رمادي ثانوي
            'success': '#10b981',      # أخضر نجاح
            'warning': '#f59e0b',      # برتقالي تحذير
            'danger': '#ef4444',       # أحمر خطأ
            'dark': '#0f172a',         # أسود داكن
            'darker': '#020617',       # أسود أغمق
            'light': '#f8fafc',        # أبيض فاتح
            'gray': '#64748b',         # رمادي
            'blue_light': '#93c5fd',   # أزرق فاتح
            'green_light': '#6ee7b7',  # أخضر فاتح
            'purple': '#8b5cf6',       # بنفسجي
            'pink': '#ec4899',         # وردي
            'yellow': '#fbbf24',       # أصفر
            'cyan': '#06b6d4'          # سماوي
        }
        
        # الخطوط
        self.fonts = {
            'title': ('Arial', 24, 'bold'),
            'subtitle': ('Arial', 18, 'bold'),
            'heading': ('Arial', 16, 'bold'),
            'body': ('Arial', 12),
            'small': ('Arial', 10),
            'code': ('Courier', 11)
        }
        
        # الأنماط
        self.styles = {
            'title_bg': self.colors['dark'],
            'title_fg': self.colors['blue_light'],
            'frame_bg': self.colors['darker'],
            'button_bg': self.colors['primary'],
            'button_fg': 'white',
            'entry_bg': self.colors['light'],
            'entry_fg': self.colors['dark'],
            'text_bg': self.colors['light'],
            'text_fg': self.colors['dark']
        }

class UIEnhancer:
    """محسن واجهة التطبيق الرئيسي"""
    
    def __init__(self, root):
        self.root = root
        self.ui = ModernUI()
        self.setup_root()
        self.setup_styles()
        
    def setup_root(self):
        """إعداد النافذة الرئيسية"""
        self.root.title("🔵 التطبيق الخارق للعلامة الزرقاء - Super Blue Badge App")
        self.root.geometry("1400x900")
        self.root.configure(bg=self.ui.colors['dark'])
        
        # أيقونة التطبيق
        try:
            self.root.iconbitmap('icon.ico')
        except:
            pass
        
        # جعل النافذة قابلة للتكبير
        self.root.minsize(1200, 800)
        
    def setup_styles(self):
        """إعداد أنماط ttk"""
        style = ttk.Style()
        style.theme_use('clam')
        
        # أنماط الـ Notebook
        style.configure('Modern.TNotebook', 
                       background=self.ui.colors['dark'],
                       borderwidth=0)
        style.configure('Modern.TNotebook.Tab', 
                       background=self.ui.colors['gray'],
                       foreground='white',
                       padding=[20, 10],
                       font=self.ui.fonts['body'])
        style.map('Modern.TNotebook.Tab',
                 background=[('selected', self.ui.colors['primary'])],
                 foreground=[('selected', 'white')])
        
        # أنماط الأزرار
        style.configure('Modern.TButton',
                       background=self.ui.colors['primary'],
                       foreground='white',
                       font=self.ui.fonts['body'],
                       padding=[15, 8])
        style.map('Modern.TButton',
                 background=[('active', self.ui.colors['blue_light'])])
        
        # أنماط الإطارات
        style.configure('Modern.TFrame',
                       background=self.ui.colors['darker'])
        style.configure('Modern.TLabelframe',
                       background=self.ui.colors['darker'],
                       foreground=self.ui.colors['blue_light'],
                       font=self.ui.fonts['heading'])
        style.configure('Modern.TLabelframe.Label',
                       background=self.ui.colors['darker'],
                       foreground=self.ui.colors['blue_light'],
                       font=self.ui.fonts['heading'])
        
        # أنماط حقول الإدخال
        style.configure('Modern.TEntry',
                       fieldbackground=self.ui.colors['light'],
                       foreground=self.ui.colors['dark'],
                       font=self.ui.fonts['body'])
        
        # أنماط القوائم المنسدلة
        style.configure('Modern.TCombobox',
                       fieldbackground=self.ui.colors['light'],
                       background=self.ui.colors['primary'],
                       foreground='white',
                       font=self.ui.fonts['body'])
        
    def create_modern_header(self, parent):
        """إنشاء رأس حديث"""
        header_frame = tk.Frame(parent, 
                               bg=self.ui.colors['dark'],
                               height=100)
        header_frame.pack(fill='x', pady=(0, 10))
        header_frame.pack_propagate(False)
        
        # شعار التطبيق
        logo_label = tk.Label(header_frame,
                             text="🔵",
                             font=('Arial', 48),
                             bg=self.ui.colors['dark'],
                             fg=self.ui.colors['blue_light'])
        logo_label.pack(side='left', padx=20, pady=20)
        
        # عنوان التطبيق
        title_frame = tk.Frame(header_frame, bg=self.ui.colors['dark'])
        title_frame.pack(side='left', padx=20, pady=20)
        
        title_label = tk.Label(title_frame,
                              text="التطبيق الخارق للعلامة الزرقاء",
                              font=self.ui.fonts['title'],
                              bg=self.ui.colors['dark'],
                              fg=self.ui.colors['blue_light'])
        title_label.pack()
        
        subtitle_label = tk.Label(title_frame,
                                 text="Super Blue Badge Application - Complete Solution",
                                 font=self.ui.fonts['subtitle'],
                                 bg=self.ui.colors['dark'],
                                 fg=self.ui.colors['gray'])
        subtitle_label.pack()
        
        # معلومات الحالة
        status_frame = tk.Frame(header_frame, bg=self.ui.colors['dark'])
        status_frame.pack(side='right', padx=20, pady=20)
        
        self.status_label = tk.Label(status_frame,
                                    text="جاهز للعمل",
                                    font=self.ui.fonts['body'],
                                    bg=self.ui.colors['dark'],
                                    fg=self.ui.colors['success'])
        self.status_label.pack()
        
        return header_frame
    
    def create_modern_notebook(self, parent):
        """إنشاء notebook حديث"""
        notebook = ttk.Notebook(parent, style='Modern.TNotebook')
        notebook.pack(fill='both', expand=True, padx=20, pady=10)
        return notebook
    
    def create_modern_tab(self, notebook, title, icon="📋"):
        """إنشاء تبويب حديث"""
        tab_frame = ttk.Frame(notebook, style='Modern.TFrame')
        notebook.add(tab_frame, text=f"{icon} {title}")
        return tab_frame
    
    def create_modern_title(self, parent, title, subtitle=None, icon="📋"):
        """إنشاء عنوان حديث للتبويب"""
        title_frame = tk.Frame(parent, bg=self.ui.colors['darker'])
        title_frame.pack(fill='x', padx=20, pady=20)
        
        title_label = tk.Label(title_frame,
                              text=f"{icon} {title}",
                              font=self.ui.fonts['subtitle'],
                              bg=self.ui.colors['darker'],
                              fg=self.ui.colors['blue_light'])
        title_label.pack()
        
        if subtitle:
            subtitle_label = tk.Label(title_frame,
                                     text=subtitle,
                                     font=self.ui.fonts['body'],
                                     bg=self.ui.colors['darker'],
                                     fg=self.ui.colors['gray'])
            subtitle_label.pack()
        
        return title_frame
    
    def create_modern_frame(self, parent, title=None, padding=20):
        """إنشاء إطار حديث"""
        if title:
            frame = ttk.LabelFrame(parent, 
                                  text=title,
                                  style='Modern.TLabelframe',
                                  padding=padding)
        else:
            frame = ttk.Frame(parent, style='Modern.TFrame', padding=padding)
        
        frame.pack(fill='x', padx=20, pady=10)
        return frame
    
    def create_modern_button(self, parent, text, command, icon="🔘", 
                           style='primary', width=None):
        """إنشاء زر حديث"""
        colors = {
            'primary': (self.ui.colors['primary'], 'white'),
            'success': (self.ui.colors['success'], 'white'),
            'warning': (self.ui.colors['warning'], 'white'),
            'danger': (self.ui.colors['danger'], 'white'),
            'secondary': (self.ui.colors['secondary'], 'white')
        }
        
        bg_color, fg_color = colors.get(style, colors['primary'])
        
        button = tk.Button(parent,
                          text=f"{icon} {text}",
                          command=command,
                          bg=bg_color,
                          fg=fg_color,
                          font=self.ui.fonts['body'],
                          relief='flat',
                          borderwidth=0,
                          padx=20,
                          pady=10,
                          cursor='hand2',
                          width=width)
        
        # تأثيرات التحويم
        def on_enter(e):
            button.configure(bg=self.ui.colors['blue_light'])
        
        def on_leave(e):
            button.configure(bg=bg_color)
        
        button.bind('<Enter>', on_enter)
        button.bind('<Leave>', on_leave)
        
        return button
    
    def create_modern_entry(self, parent, label, default_value="", width=40):
        """إنشاء حقل إدخال حديث"""
        frame = tk.Frame(parent, bg=self.ui.colors['darker'])
        frame.pack(fill='x', pady=5)
        
        label_widget = tk.Label(frame,
                               text=label,
                               font=self.ui.fonts['body'],
                               bg=self.ui.colors['darker'],
                               fg=self.ui.colors['blue_light'])
        label_widget.pack(anchor='w')
        
        entry = tk.Entry(frame,
                        font=self.ui.fonts['body'],
                        bg=self.ui.colors['light'],
                        fg=self.ui.colors['dark'],
                        relief='flat',
                        borderwidth=1,
                        width=width)
        entry.pack(fill='x', pady=5)
        entry.insert(0, default_value)
        
        return entry
    
    def create_modern_text(self, parent, label, height=10, width=60):
        """إنشاء منطقة نص حديثة"""
        frame = tk.Frame(parent, bg=self.ui.colors['darker'])
        frame.pack(fill='both', expand=True, pady=5)
        
        if label:
            label_widget = tk.Label(frame,
                                   text=label,
                                   font=self.ui.fonts['body'],
                                   bg=self.ui.colors['darker'],
                                   fg=self.ui.colors['blue_light'])
            label_widget.pack(anchor='w')
        
        text_widget = tk.Text(frame,
                             font=self.ui.fonts['code'],
                             bg=self.ui.colors['light'],
                             fg=self.ui.colors['dark'],
                             relief='flat',
                             borderwidth=1,
                             height=height,
                             width=width)
        text_widget.pack(fill='both', expand=True, pady=5)
        
        # شريط التمرير
        scrollbar = tk.Scrollbar(frame, orient='vertical', command=text_widget.yview)
        scrollbar.pack(side='right', fill='y')
        text_widget.configure(yscrollcommand=scrollbar.set)
        
        return text_widget
    
    def create_modern_progress(self, parent, label):
        """إنشاء شريط تقدم حديث"""
        frame = tk.Frame(parent, bg=self.ui.colors['darker'])
        frame.pack(fill='x', pady=5)
        
        label_widget = tk.Label(frame,
                               text=label,
                               font=self.ui.fonts['body'],
                               bg=self.ui.colors['darker'],
                               fg=self.ui.colors['blue_light'])
        label_widget.pack(anchor='w')
        
        progress = ttk.Progressbar(frame,
                                  mode='determinate',
                                  length=400)
        progress.pack(fill='x', pady=5)
        
        return progress
    
    def create_modern_status_bar(self, parent):
        """إنشاء شريط حالة حديث"""
        status_frame = tk.Frame(parent, 
                               bg=self.ui.colors['dark'],
                               height=30)
        status_frame.pack(fill='x', side='bottom')
        status_frame.pack_propagate(False)
        
        self.status_text = tk.Text(status_frame,
                                  font=self.ui.fonts['small'],
                                  bg=self.ui.colors['dark'],
                                  fg=self.ui.colors['gray'],
                                  height=1,
                                  relief='flat',
                                  borderwidth=0)
        self.status_text.pack(fill='x', padx=10, pady=5)
        
        return status_frame
    
    def show_modern_message(self, title, message, message_type='info'):
        """عرض رسالة حديثة"""
        icons = {
            'info': 'ℹ️',
            'success': '✅',
            'warning': '⚠️',
            'error': '❌'
        }
        
        icon = icons.get(message_type, 'ℹ️')
        messagebox.showinfo(f"{icon} {title}", message)
    
    def update_status(self, message, status_type='info'):
        """تحديث حالة التطبيق"""
        colors = {
            'info': self.ui.colors['blue_light'],
            'success': self.ui.colors['success'],
            'warning': self.ui.colors['warning'],
            'error': self.ui.colors['danger']
        }
        
        color = colors.get(status_type, self.ui.colors['blue_light'])
        
        if hasattr(self, 'status_label'):
            self.status_label.configure(text=message, fg=color)
        
        if hasattr(self, 'status_text'):
            timestamp = datetime.now().strftime('%H:%M:%S')
            status_message = f"[{timestamp}] {message}\n"
            self.status_text.insert(tk.END, status_message)
            self.status_text.see(tk.END)
    
    def create_modern_grid(self, parent, rows, cols):
        """إنشاء شبكة حديثة"""
        frame = tk.Frame(parent, bg=self.ui.colors['darker'])
        frame.pack(fill='both', expand=True, padx=20, pady=10)
        
        # تكوين الشبكة
        for i in range(rows):
            frame.grid_rowconfigure(i, weight=1)
        for j in range(cols):
            frame.grid_columnconfigure(j, weight=1)
        
        return frame

def apply_modern_theme(root):
    """تطبيق الثيم الحديث على النافذة"""
    enhancer = UIEnhancer(root)
    return enhancer

# مثال على الاستخدام
if __name__ == "__main__":
    root = tk.Tk()
    enhancer = apply_modern_theme(root)
    
    # إنشاء واجهة تجريبية
    header = enhancer.create_modern_header(root)
    notebook = enhancer.create_modern_notebook(root)
    
    # تبويب تجريبي
    tab = enhancer.create_modern_tab(notebook, "التبويب التجريبي", "🧪")
    title = enhancer.create_modern_title(tab, "عنوان تجريبي", "وصف تجريبي", "🧪")
    
    frame = enhancer.create_modern_frame(tab, "إطار تجريبي")
    entry = enhancer.create_modern_entry(frame, "حقل تجريبي", "قيمة تجريبية")
    button = enhancer.create_modern_button(frame, "زر تجريبي", lambda: enhancer.show_modern_message("نجح", "تم النقر على الزر!", "success"), "🔘", "success")
    
    status_bar = enhancer.create_modern_status_bar(root)
    
    root.mainloop()