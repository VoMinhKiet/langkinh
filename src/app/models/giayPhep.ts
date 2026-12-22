// Model: phần mềm nguồn mở có mặt trong bản phát hành và nội dung giấy phép phải kèm theo.
// Dòng bản quyền chép từ file LICENSE của từng gói. Thêm hoặc bỏ thư viện chạy trong app thì sửa danh sách này.

export interface PhanMem {
  ten: string
  dungDe: string
  banQuyen: readonly string[]
}

export const PHAN_MEM: readonly PhanMem[] = [
  { ten: 'React, React DOM, Scheduler', dungDe: 'dựng giao diện', banQuyen: ['Copyright (c) Meta Platforms, Inc. and affiliates.'] },
  {
    ten: 'React Router (kèm route-pattern, cookie-es)',
    dungDe: 'chuyển trang',
    banQuyen: [
      'Copyright (c) React Training LLC 2015-2019',
      'Copyright (c) Remix Software Inc. 2020-2021',
      'Copyright (c) Shopify Inc. 2022-2023',
      'Copyright (c) 2025 Shopify Inc.',
      'Cookie-es copyright (c) Pooya Parsa',
      'Copyright (c) 2012-2014 Roman Shtylman',
      'Copyright (c) 2015 Douglas Christopher Wilson',
    ],
  },
  {
    ten: 'marked',
    dungDe: 'hiển thị phần lý thuyết',
    banQuyen: ['Copyright (c) 2018+, MarkedJS', 'Copyright (c) 2011-2018, Christopher Jeffrey', 'Markdown: Copyright © 2004, John Gruber (giấy phép BSD bên dưới)'],
  },
  {
    ten: 'Workbox, vite-plugin-pwa',
    dungDe: 'dùng khi mất mạng',
    banQuyen: ['Copyright 2018 Google LLC', 'Copyright (c) 2020-PRESENT Anthony Fu'],
  },
]

/** Nguyên văn giấy phép MIT (các gói trên đều dùng), giữ tiếng Anh vì bản gốc mới có giá trị. */
export const GIAY_PHEP_MIT: readonly string[] = [
  'Permission is hereby granted, free of charge, to any person obtaining a copy of this software and associated documentation files (the "Software"), to deal in the Software without restriction, including without limitation the rights to use, copy, modify, merge, publish, distribute, sublicense, and/or sell copies of the Software, and to permit persons to whom the Software is furnished to do so, subject to the following conditions:',
  'The above copyright notice and this permission notice shall be included in all copies or substantial portions of the Software.',
  'THE SOFTWARE IS PROVIDED "AS IS", WITHOUT WARRANTY OF ANY KIND, EXPRESS OR IMPLIED, INCLUDING BUT NOT LIMITED TO THE WARRANTIES OF MERCHANTABILITY, FITNESS FOR A PARTICULAR PURPOSE AND NONINFRINGEMENT. IN NO EVENT SHALL THE AUTHORS OR COPYRIGHT HOLDERS BE LIABLE FOR ANY CLAIM, DAMAGES OR OTHER LIABILITY, WHETHER IN AN ACTION OF CONTRACT, TORT OR OTHERWISE, ARISING FROM, OUT OF OR IN CONNECTION WITH THE SOFTWARE OR THE USE OR OTHER DEALINGS IN THE SOFTWARE.',
]

/** Giấy phép của Markdown, gói marked yêu cầu kèm theo. */
export const GIAY_PHEP_MARKDOWN: readonly string[] = [
  'Copyright © 2004, John Gruber. All rights reserved.',
  'Redistribution and use in source and binary forms, with or without modification, are permitted provided that the following conditions are met:',
  'Redistributions of source code must retain the above copyright notice, this list of conditions and the following disclaimer.',
  'Redistributions in binary form must reproduce the above copyright notice, this list of conditions and the following disclaimer in the documentation and/or other materials provided with the distribution.',
  'Neither the name "Markdown" nor the names of its contributors may be used to endorse or promote products derived from this software without specific prior written permission.',
  'This software is provided by the copyright holders and contributors "as is" and any express or implied warranties, including, but not limited to, the implied warranties of merchantability and fitness for a particular purpose are disclaimed. In no event shall the copyright owner or contributors be liable for any direct, indirect, incidental, special, exemplary, or consequential damages (including, but not limited to, procurement of substitute goods or services; loss of use, data, or profits; or business interruption) however caused and on any theory of liability, whether in contract, strict liability, or tort (including negligence or otherwise) arising in any way out of the use of this software, even if advised of the possibility of such damage.',
]
